import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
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

  // Helper to pause between retries on 503/429 spikes
  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));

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

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const promptSummary = Array.isArray(questionsAsked)
        ? questionsAsked
            .map(
              (q, idx) => `Q${idx + 1} (${q.partTitle}): ${q.promptText}`
            )
            .join('\n')
        : 'Multilevel Speaking Mock Test';

      // Preserve up to 80 seconds (1.28 MB) of contiguous speech across Parts 1.1, 1.2, 2 & 3
      const compactUpstreamBase64 =
        (mimeType || 'audio/wav').includes('wav')
          ? shrinkWavForUpstreamApi(audioBase64, 1_280_000)
          : audioBase64;

      const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
        Promise.race([
          promise,
          new Promise<T>((_, reject) =>
            setTimeout(() => reject(new Error('Upstream model timeout')), ms)
          ),
        ]);

      const candidateModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];

      for (let i = 0; i < candidateModels.length; i++) {
        const modelName = candidateModels[i];
        try {
          const response = await withTimeout(
            ai.models.generateContent({
              model: modelName,
              contents: {
                parts: [
                  {
                    inlineData: {
                      mimeType: mimeType || 'audio/wav',
                      data: compactUpstreamBase64,
                    },
                  },
                  {
                    text: `You are an official Uzbekistan National Multilevel (BMBA / CEFR B1-B2-C1) Speaking Examiner.
Listen carefully to the candidate's spoken English in this audio recording for "${testTitle || 'Multilevel Speaking Test'}".
(Note: Long silent gaps between questions were trimmed; evaluate the candidate's spoken English directly on its fluency, lexical resource, grammatical range/accuracy, and pronunciation.)

Questions asked in this session:
${promptSummary}

UZBEKISTAN MULTILEVEL SCORING RUBRIC (0–75 Rasch Scale — DIFFERENTIATE ACCURATELY BETWEEN SPEAKERS!):
Do NOT default to 65! Grade each recording strictly according to the speaker's actual spoken performance:
- 65–75 = CEFR C1 (IELTS 7.0–8.0): Speaks fluently and develops ideas coherently across Parts 1, 2, and 3 with rich vocabulary, natural collocations, and complex sentence structures. A strong C1 speaker with minor natural slips should score around 67–71.
- 60–64 = Upper CEFR B2 (IELTS 6.5): Speaks at length with connected sentences and clear pronunciation, but uses somewhat predictable vocabulary/connectors or makes occasional grammar slips that keep it just below C1.
- 51–59 = Lower CEFR B2 (IELTS 5.5–6.0): Communicates relevantly on the topics, but exhibits noticeable mid-sentence pauses/hesitations, simpler vocabulary, repetitive phrasing, or frequent grammar/preposition/article mistakes (must score BELOW 60, e.g., 52–58).
- 38–50 = CEFR B1 (IELTS 5.0): Uses mostly simple sentences, short or hesitant responses, frequent pauses to search for words, or basic grammatical errors (must score 40–50).
- 0–37 = Below B1: Only for silent, unintelligible, or non-English audio.

Provide a fair, accurate evaluation that reflects this specific speaker's true level, plus a 4-part "partBreakdown" for Part 1.1, Part 1.2, Part 2, and Part 3 listing actual spoken content ("whatYouSaid"), specific mistakes from their speech ("Mistake -> Correction"), and a corrected model sentence.`,
                  },
                ],
              },
              config: {
                ...(modelName === 'gemini-4-hydrogen'
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    overallScaledScore: {
                      type: Type.INTEGER,
                      description:
                        'Overall Uzbekistan Multilevel Speaking scaled score from 0 to 75.',
                    },
                    cefrLevel: {
                      type: Type.STRING,
                      description: 'One of: "C1", "B2", "B1", or "Below B1".',
                    },
                    ieltsEquivalent: {
                      type: Type.STRING,
                      description:
                        'Equivalent IELTS Speaking band (e.g. "5.5", "6.0", "6.5", "7.0").',
                    },
                    fluencyScore: {
                      type: Type.INTEGER,
                      description: 'Fluency and Coherence score from 0 to 75.',
                    },
                    lexicalScore: {
                      type: Type.INTEGER,
                      description:
                        'Lexical Resource (vocabulary) score from 0 to 75.',
                    },
                    grammarScore: {
                      type: Type.INTEGER,
                      description:
                        'Grammatical Range and Accuracy score from 0 to 75.',
                    },
                    pronunciationScore: {
                      type: Type.INTEGER,
                      description:
                        'Pronunciation and Intonation score from 0 to 75.',
                    },
                    transcriptSummary: {
                      type: Type.STRING,
                      description:
                        'Transcript or summary of what the candidate actually said in their recorded responses.',
                    },
                    overallFeedback: {
                      type: Type.STRING,
                      description:
                        'Constructive 2-3 sentence examiner assessment of the candidate’s performance.',
                    },
                    strengths: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        '2 to 3 specific strengths observed in the speech.',
                    },
                    improvements: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        '2 to 3 actionable grammar, vocabulary, or fluency improvements.',
                    },
                    sampleC1Upgrade: {
                      type: Type.STRING,
                      description:
                        'A high-scoring C1 model response snippet showing how to answer one of the tested questions with advanced vocabulary.',
                    },
                    partBreakdown: {
                      type: Type.ARRAY,
                      description:
                        'Detailed mistake and score breakdown for each of the 4 Speaking parts: Part 1.1, Part 1.2, Part 2, and Part 3.',
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          partId: {
                            type: Type.STRING,
                            description: 'One of "1.1", "1.2", "2", or "3".',
                          },
                          partTitle: {
                            type: Type.STRING,
                            description:
                              'Title of the part, e.g. "Part 1.1 · Personal Interview (Q1–Q3)".',
                          },
                          score: {
                            type: Type.INTEGER,
                            description: 'Score for this part from 0 to 75.',
                          },
                          whatYouSaid: {
                            type: Type.STRING,
                            description:
                              'Brief transcript or summary of what the candidate said in this part.',
                          },
                          mistakes: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description:
                              '2 to 3 specific grammar, lexical, or fluency mistakes made in this part with corrections ("Mistake -> Correction").',
                          },
                          correctedSample: {
                            type: Type.STRING,
                            description:
                              'A natural B2/C1 corrected model sentence for this specific part.',
                          },
                        },
                        required: [
                          'partId',
                          'partTitle',
                          'score',
                          'whatYouSaid',
                          'mistakes',
                          'correctedSample',
                        ],
                      },
                    },
                  },
                  required: [
                    'overallScaledScore',
                    'cefrLevel',
                    'ieltsEquivalent',
                    'fluencyScore',
                    'lexicalScore',
                    'grammarScore',
                    'pronunciationScore',
                    'transcriptSummary',
                    'overallFeedback',
                    'strengths',
                    'improvements',
                    'sampleC1Upgrade',
                    'partBreakdown',
                  ],
                },
              },
            }),
            18000
          );

          const rawJson = (response.text ?? '').trim();
          if (rawJson) {
            const parsed = JSON.parse(rawJson);
            if (typeof parsed.overallScaledScore === 'number') {
              const clampedOverall = Math.max(
                0,
                Math.min(75, Math.round(parsed.overallScaledScore))
              );
              parsed.overallScaledScore = clampedOverall;
              if (clampedOverall >= 65) {
                parsed.cefrLevel = 'C1';
                parsed.ieltsEquivalent = clampedOverall >= 70 ? '7.5' : '7.0';
              } else if (clampedOverall >= 51) {
                parsed.cefrLevel = 'B2';
                parsed.ieltsEquivalent = clampedOverall >= 58 ? '6.5' : '6.0';
              } else if (clampedOverall >= 38) {
                parsed.cefrLevel = 'B1';
                parsed.ieltsEquivalent = clampedOverall >= 45 ? '5.5' : '5.0';
              } else {
                parsed.cefrLevel = 'Below B1';
                parsed.ieltsEquivalent = '4.5';
              }
            }
            res.json(parsed);
            return;
          }
        } catch {
          if (i < candidateModels.length - 1) {
            await sleep(150);
          }
        }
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
