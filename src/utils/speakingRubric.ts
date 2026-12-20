import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { PART_MAX_RAW, finalizeEvaluation } from './speakingScoring.js';

/**
 * Shared Multilevel Speaking scoring logic, used by both server.ts (local/Express)
 * and api/evaluate-speaking.ts (Vercel). Gemini marks each part with RAW points
 * against the rubric below; the 0-75 score is then calculated here in code so that
 * results are consistent.
 */

const RUBRIC = `
OFFICIAL SCORING (Uzbekistan Multilevel Speaking)
Each part gets a RAW score: Part 1.1 = 0-5, Part 1.2 = 0-5, Part 2 = 0-5, Part 3 = 0-6 (total 21).
Raw points reflect the CEFR level shown by the performance in that part:
  Part 1.1 targets A1-A2, Part 1.2 targets B1, Part 2 targets B2, Part 3 targets C1.
Mark fairly against the descriptors: reward what the candidate does well, and do not mark down for a foreign accent that does not strain the listener.

FOUR CRITERIA (judge every part on all four):
A. Fluency and Coherence
 - C1: fluent and spontaneous with almost no effort; wide variety of discourse markers and cohesive devices link complex ideas.
 - B2: stretches of language at a fairly even tempo; occasional hesitation; few noticeably long pauses; links ideas clearly (however, on the other hand, moreover).
 - B1: keeps going comprehensibly, but pausing for planning and repair is very evident, especially in longer turns; basic linkers (and, but, because, so).
 - A1-A2: short, isolated, mostly pre-packaged utterances with frequent pausing.
B. Lexical Resource
 - C1: broad repertoire, circumlocution, idioms, collocations, precise vocabulary for abstract topics.
 - B2: sufficient range to describe, give viewpoints and develop arguments; varies wording; some gaps cause hesitation.
 - B1: enough vocabulary for familiar topics with some circumlocution; major errors on complex thoughts.
 - A1-A2: basic vocabulary, isolated words and simple phrases on concrete everyday situations.
C. Grammatical Range and Accuracy
 - C1: consistently high accuracy; errors rare and usually self-corrected; wide range of complex structures.
 - B2: relatively high control; no errors that cause misunderstanding; mix of simple and complex structures.
 - B1: reasonable accuracy in familiar contexts; noticeable mother-tongue influence; meaning still clear; mostly basic tenses and simple structures.
 - A1-A2: some simple structures correct, but basic mistakes systematically occur (tenses, subject-verb agreement).
D. Pronunciation and Intonation
 - C1: clear and natural; varied intonation and correct sentence stress.
 - B2: clear, natural; first-language accent may be noticeable but rarely strains the listener.
 - B1: generally intelligible; foreign accent sometimes evident; occasional mispronunciations.
 - A1-A2: very limited repertoire of words understood only with some effort.

TASK REQUIREMENTS PER PART (a part that misses its goal loses points):
 - Part 1.1 (0-5): answers the personal questions directly and extends beyond one-word answers (a reason or brief detail within 30 seconds).
 - Part 1.2 (0-5): identifies clear similarities and differences between the two pictures, and justifies personal preferences/opinions.
 - Part 2 (0-5): addresses all three bullet-point questions coherently within 2 minutes without wasting time describing the image.
 - Part 3 (0-6): balanced discussion covering both the FOR and AGAINST points on screen, with clear reasoning and a conclusion.

CRITERION SCORES (fluencyScore, lexicalScore, grammarScore, pronunciationScore): give each on the 0-75 scale using the CEFR bands:
 C1 = 65-75, B2 = 51-64, B1 = 38-50, A2 = 20-37, A1 = 0-19.

RULES: Base every mark on what is actually audible. A part that is clearly silent, unintelligible or not in English scores 0. Never give 0 just because audio is short, trimmed or hard to place: judge the level you can hear.
`;

export interface SpeakingEvalInput {
  audioBase64: string;
  mimeType?: string;
  testTitle?: string;
  questionsAsked?: { partTitle: string; promptText: string }[];
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
  Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Upstream model timeout')), ms)
    ),
  ]);

const str = (description: string) => ({ type: Type.STRING, description });
const int = (description: string) => ({ type: Type.INTEGER, description });


export interface SpeakingPartEvalInput {
  audioBase64: string;
  mimeType?: string;
  partId: string;
  testTitle?: string;
  questionsAsked?: { partTitle: string; promptText: string }[];
}

/** Marks ONE part (full audio of that part only). Returns null on failure. */
export async function evaluateSpeakingPartWithGemini(
  input: SpeakingPartEvalInput
): Promise<Record<string, unknown> | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const max = PART_MAX_RAW[input.partId];
  if (!max) return null;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const questions = (input.questionsAsked || [])
    .map((q, i) => `Q${i + 1} (${q.partTitle}): ${q.promptText}`)
    .join('\n');

  const prompt = `You are an official Uzbekistan National Multilevel (CEFR) Speaking Examiner.
This recording contains ONLY Part ${input.partId} of "${input.testTitle || 'Multilevel Speaking Test'}". Each answer starts with a short beep. Silent gaps were trimmed.

Questions in this part:
${questions}

${RUBRIC}

Mark ONLY Part ${input.partId}: give rawScore from 0 to ${max} using the descriptors and this part's task requirements.
Also give the four criterion scores (0-75 CEFR scale), what the candidate said, 2-3 mistakes as "Mistake -> Correction", one corrected model sentence, 1-2 strengths, 1-2 improvements and a one-sentence feedback.`;

  const str = (d: string) => ({ type: Type.STRING, description: d });
  const int = (d: string) => ({ type: Type.INTEGER, description: d });
  const arr = (d: string) => ({ type: Type.ARRAY, items: { type: Type.STRING }, description: d });

  const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
  for (let i = 0; i < models.length; i++) {
    const modelName = models[i];
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              { inlineData: { mimeType: input.mimeType || 'audio/wav', data: input.audioBase64 } },
              { text: prompt },
            ],
          },
          config: {
            temperature: 0.2,
            ...(modelName === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                rawScore: int(`RAW mark for this part, 0-${max}.`),
                fluencyScore: int('Fluency and Coherence, 0-75.'),
                lexicalScore: int('Lexical Resource, 0-75.'),
                grammarScore: int('Grammatical Range and Accuracy, 0-75.'),
                pronunciationScore: int('Pronunciation and Intonation, 0-75.'),
                whatYouSaid: str('Brief summary of what the candidate said.'),
                mistakes: arr('2-3 items, each "Mistake -> Correction".'),
                correctedSample: str('A natural corrected model sentence.'),
                strengths: arr('1-2 strengths.'),
                improvements: arr('1-2 actionable improvements.'),
                feedback: str('One sentence of examiner feedback.'),
              },
              required: [
                'rawScore', 'fluencyScore', 'lexicalScore', 'grammarScore', 'pronunciationScore',
                'whatYouSaid', 'mistakes', 'correctedSample', 'strengths', 'improvements', 'feedback',
              ],
            },
          },
        }),
        25000
      );
      const text = (response.text ?? '').trim();
      if (!text) continue;
      const p = JSON.parse(text);
      const clamp = (n: unknown, m: number) => Math.max(0, Math.min(m, Math.round(Number(n) || 0)));
      return {
        ...p,
        partId: input.partId,
        rawScore: clamp(p.rawScore, max),
        fluencyScore: clamp(p.fluencyScore, 75),
        lexicalScore: clamp(p.lexicalScore, 75),
        grammarScore: clamp(p.grammarScore, 75),
        pronunciationScore: clamp(p.pronunciationScore, 75),
      };
    } catch {
      if (i < models.length - 1) await sleep(150);
    }
  }
  return null;
}

/** Returns the evaluation (in the shape the front end already expects) or null on failure. */
export async function evaluateSpeakingWithGemini(
  input: SpeakingEvalInput,
  compactAudioBase64: string
): Promise<Record<string, unknown> | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const promptSummary = Array.isArray(input.questionsAsked)
    ? input.questionsAsked
        .map((q, idx) => `Q${idx + 1} (${q.partTitle}): ${q.promptText}`)
        .join('\n')
    : 'Multilevel Speaking Mock Test';

  const prompt = `You are an official Uzbekistan National Multilevel (CEFR) Speaking Examiner.
Listen to the candidate's English in this recording for "${input.testTitle || 'Multilevel Speaking Test'}".
Long silent gaps between questions were trimmed, and the recording may be a shortened excerpt of the full test: estimate each part's mark from the candidate's evident level and do not give 0 to a part only because you cannot clearly hear it.

Questions asked:
${promptSummary}

${RUBRIC}

First work out what the candidate said in each part, then assign the RAW mark for each part using the descriptors above.
For each part also list 2-3 specific mistakes in the form "Mistake -> Correction" and give one corrected model sentence.`;

  const partItem = {
    type: Type.OBJECT,
    properties: {
      partId: str('One of "1.1", "1.2", "2", "3".'),
      partTitle: str('e.g. "Part 1.1 · Personal Interview (Q1–Q3)".'),
      rawScore: int('RAW mark: Part 1.1/1.2/2 = 0-5, Part 3 = 0-6.'),
      whatYouSaid: str('Brief transcript or summary of what the candidate said in this part.'),
      mistakes: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '2-3 specific mistakes, each as "Mistake -> Correction".',
      },
      correctedSample: str('A natural corrected model sentence for this part.'),
    },
    required: ['partId', 'partTitle', 'rawScore', 'whatYouSaid', 'mistakes', 'correctedSample'],
  };

  const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];

  for (let i = 0; i < models.length; i++) {
    const modelName = models[i];
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: modelName,
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: input.mimeType || 'audio/wav',
                  data: compactAudioBase64,
                },
              },
              { text: prompt },
            ],
          },
          config: {
            temperature: 0.2,
            ...(modelName === 'gemini-4-hydrogen'
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : {}),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                fluencyScore: int('Fluency and Coherence, 0-75.'),
                lexicalScore: int('Lexical Resource, 0-75.'),
                grammarScore: int('Grammatical Range and Accuracy, 0-75.'),
                pronunciationScore: int('Pronunciation and Intonation, 0-75.'),
                transcriptSummary: str('What the candidate actually said overall.'),
                overallFeedback: str('Constructive 2-3 sentence examiner assessment.'),
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
                sampleC1Upgrade: str('A high-scoring C1 model answer snippet for one tested question.'),
                partBreakdown: { type: Type.ARRAY, items: partItem },
              },
              required: [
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

      const text = (response.text ?? '').trim();
      if (!text) continue;
      return finalizeEvaluation(JSON.parse(text));
    } catch {
      if (i < models.length - 1) await sleep(150);
    }
  }
  return null;
}

