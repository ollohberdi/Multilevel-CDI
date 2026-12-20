import { evaluateSpeakingWithGemini, evaluateSpeakingPartWithGemini } from '../src/utils/speakingRubric.js';
import {
  buildAcousticFallbackEvaluation,
  shrinkWavForUpstreamApi,
} from '../src/utils/speakingProsodyEvaluator.js';

export default async function handler(
  req: {
    method?: string;
    body?: {
      audioBase64?: string;
      mimeType?: string;
      testTitle?: string;
      questionsAsked?: { partTitle: string; promptText: string }[];
      partId?: string;
    };
  },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    json: (data: unknown) => void;
  }
) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { audioBase64, mimeType, testTitle, questionsAsked, partId } = req.body || {};

    if (!audioBase64) {
      res.status(400).json({ error: 'Missing recorded audio data' });
      return;
    }

    // Per-part mode: mark ONE part from its full audio (no acoustic fallback here;
    // the browser falls back itself if any part fails).
    if (partId) {
      const partResult = await evaluateSpeakingPartWithGemini({
        audioBase64,
        mimeType,
        partId,
        testTitle,
        questionsAsked,
      });
      if (partResult) {
        res.json(partResult);
      } else {
        res.status(502).json({ error: 'Part evaluation failed' });
      }
      return;
    }

    const acousticBaseline = buildAcousticFallbackEvaluation(
      audioBase64,
      testTitle,
      questionsAsked
    );

    if (!process.env.GEMINI_API_KEY) {
      res.json(acousticBaseline);
      return;
    }

    const compactUpstreamBase64 = (mimeType || 'audio/wav').includes('wav')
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
}
