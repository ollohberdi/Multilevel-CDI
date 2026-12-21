import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { evaluateSpeakingWithGemini } from './src/utils/speakingRubric';
import {
  evaluateWritingTaskWithGemini,
  validateWritingInput,
} from './src/utils/writingRubric';
import { INITIAL_STUDENT_RESULTS } from './src/data/studentResults';
import {
  buildAcousticFallbackEvaluation,
  shrinkWavForUpstreamApi,
} from './src/utils/speakingProsodyEvaluator';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory cache for synthesized examiner prompts so repeated playback is instantaneous
const ttsCache = new Map<string, Buffer>();

/**
 * Splits a prompt string into sentence chunks <= 180 characters for clean TTS synthesis.
 */
function splitTextIntoChunks(text: string, maxLen = 180): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.?!:;])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).trim().length <= maxLen) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        const words = sentence.split(' ');
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length <= maxLen) {
            sub = (sub + ' ' + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Allow up to 50MB JSON payloads for base64 WAV audio evaluation
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Endpoint that returns spoken English MP3 audio for an examiner question prompt
  app.get('/api/speaking-tts', async (req, res) => {
    try {
      const rawText = typeof req.query.text === 'string' ? req.query.text : '';
      const trimmed = rawText.trim().slice(0, 1200);
      if (!trimmed) {
        res.status(400).json({ error: 'Missing text parameter' });
        return;
      }

      const cached = ttsCache.get(trimmed);
      if (cached) {
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(cached);
        return;
      }

      const chunks = splitTextIntoChunks(trimmed, 180);
      const buffers: Buffer[] = [];

      for (const chunk of chunks) {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(
          chunk
        )}`;
        const response = await fetch(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
          },
        });
        if (!response.ok) {
          throw new Error(`Upstream TTS returned ${response.status}`);
        }
        const arrBuf = await response.arrayBuffer();
        buffers.push(Buffer.from(arrBuf));
      }

      const combined = Buffer.concat(buffers);
      if (ttsCache.size > 150) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(trimmed, combined);

      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(combined);
    } catch {
      res.status(502).json({ error: 'Failed to synthesize prompt audio' });
    }
  });

  // AI Speaking Checker Endpoint calibrated to official Uzbekistan National Multilevel (BMBA) standards
  app.post('/api/evaluate-speaking', async (req, res) => {
    try {
      const { audioBase64, mimeType, testTitle, questionsAsked } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        testTitle?: string;
        questionsAsked?: { partTitle: string; promptText: string }[];
      };

      if (!audioBase64) {
        res.status(400).json({ error: 'Missing recorded audio data' });
        return;
      }

      // Compute full-recording acoustic prosody analysis first
      const acousticBaseline = buildAcousticFallbackEvaluation(
        audioBase64,
        testTitle,
        questionsAsked
      );

      // If no API key is configured, return the differentiated acoustic prosody evaluation immediately
      if (!process.env.GEMINI_API_KEY) {
        res.json(acousticBaseline);
        return;
      }

      const compactUpstreamBase64 =
        (mimeType || 'audio/wav').includes('wav')
          ? shrinkWavForUpstreamApi(audioBase64, 1_280_000)
          : audioBase64;

      const result = await evaluateSpeakingWithGemini(
        { audioBase64, mimeType, testTitle, questionsAsked },
        compactUpstreamBase64
      );
      if (result) {
        res.json(result);
        return;
      }

      res.json(acousticBaseline);
    } catch {
      const fallbackEvaluation = buildAcousticFallbackEvaluation(
        req.body?.audioBase64 || '',
        req.body?.testTitle,
        req.body?.questionsAsked
      );
      res.json(fallbackEvaluation);
    }
  });

  // AI Writing Checker Endpoint calibrated to official Uzbekistan National Multilevel (BMBA) standards
  app.post('/api/evaluate-writing', async (req, res) => {
    const validated = validateWritingInput(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error, code: 'invalid_input' });
      return;
    }

    try {
      const result = await evaluateWritingTaskWithGemini(validated.value);
      if (!result.ok) {
        res.status(result.status).json({ error: result.error, code: result.code });
        return;
      }
      res.json(result.data);
    } catch {
      res.status(502).json({
        error: 'Unexpected error while grading writing.',
        code: 'upstream_error',
      });
    }
  });

  // Read-only Official Student Certificate Results endpoint
  app.get('/api/student-results', (_req, res) => {
    res.json({ results: INITIAL_STUDENT_RESULTS });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
