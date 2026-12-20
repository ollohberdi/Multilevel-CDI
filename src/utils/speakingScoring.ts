// Pure scoring helpers (no server-only imports) shared by the API and the browser.

export const PART_MAX_RAW: Record<string, number> = {
  '1.1': 5,
  '1.2': 5,
  '2': 5,
  '3': 6,
};
export const TOTAL_MAX_RAW = 21;

/**
 * INTERIM raw -> 0-75 conversion. The official UzBMB conversion table has not
 * been supplied yet. Anchors used: 0 -> 0, 18 -> 65 (C1 starts around 18 raw),
 * 21 -> 75. Linear in between. REPLACE with the official table when available
 * (edit RAW_TO_SCALED_ANCHORS or swap the function body).
 */
const RAW_TO_SCALED_ANCHORS: [number, number][] = [
  [0, 0],
  [18, 65],
  [21, 75],
];

export function rawToScaled(raw: number): number {
  const r = Math.max(0, Math.min(TOTAL_MAX_RAW, raw));
  for (let i = 1; i < RAW_TO_SCALED_ANCHORS.length; i++) {
    const [x0, y0] = RAW_TO_SCALED_ANCHORS[i - 1];
    const [x1, y1] = RAW_TO_SCALED_ANCHORS[i];
    if (r <= x1) {
      return Math.round(y0 + ((r - x0) / (x1 - x0)) * (y1 - y0));
    }
  }
  return 75;
}

export function scaledToLevel(score: number): {
  cefrLevel: 'C1' | 'B2' | 'B1' | 'Below B1';
  ieltsEquivalent: string;
} {
  if (score >= 65) return { cefrLevel: 'C1', ieltsEquivalent: score >= 70 ? '7.5' : '7.0' };
  if (score >= 51) return { cefrLevel: 'B2', ieltsEquivalent: score >= 58 ? '6.5' : '6.0' };
  if (score >= 38) return { cefrLevel: 'B1', ieltsEquivalent: score >= 45 ? '5.5' : '5.0' };
  return { cefrLevel: 'Below B1', ieltsEquivalent: '4.5' };
}

/** Turns the model's raw part marks into the 0-75 result the UI expects. */
export function finalizeEvaluation(parsed: any): Record<string, unknown> {
  const clamp = (n: unknown, max: number) =>
    Math.max(0, Math.min(max, Math.round(Number(n) || 0)));

  const parts: any[] = Array.isArray(parsed.partBreakdown) ? parsed.partBreakdown : [];
  let totalRaw = 0;

  parsed.partBreakdown = parts.map((p) => {
    const max = PART_MAX_RAW[String(p.partId)] ?? 5;
    const raw = clamp(p.rawScore, max);
    totalRaw += raw;
    return {
      ...p,
      rawScore: raw,
      maxRawScore: max,
      // UI shows part scores on the 0-75 scale
      score: Math.round((raw / max) * 75),
    };
  });

  const overall = rawToScaled(totalRaw);
  parsed.rawTotal = totalRaw;
  parsed.rawTotalMax = TOTAL_MAX_RAW;
  parsed.overallScaledScore = overall;
  Object.assign(parsed, scaledToLevel(overall));

  for (const k of ['fluencyScore', 'lexicalScore', 'grammarScore', 'pronunciationScore']) {
    parsed[k] = clamp(parsed[k], 75);
  }
  return parsed;
}

/** One part's result as returned by /api/evaluate-speaking when partId is sent. */
export interface PartEvaluation {
  partId: string;
  partTitle: string;
  rawScore: number;
  fluencyScore: number;
  lexicalScore: number;
  grammarScore: number;
  pronunciationScore: number;
  whatYouSaid: string;
  mistakes: string[];
  correctedSample: string;
  strengths: string[];
  improvements: string[];
  feedback: string;
}

/** Merges per-part results into the evaluation shape the UI expects (0-75 calculated here). */
export function combinePartEvaluations(parts: PartEvaluation[]): Record<string, unknown> {
  const order = ['1.1', '1.2', '2', '3'];
  const sorted = [...parts].sort(
    (a, b) => order.indexOf(a.partId) - order.indexOf(b.partId)
  );
  const avg = (k: keyof PartEvaluation) =>
    Math.round(
      sorted.reduce((t, p) => t + (Number(p[k]) || 0), 0) / Math.max(1, sorted.length)
    );
  const uniq = (arr: string[], n: number) => [...new Set(arr.filter(Boolean))].slice(0, n);

  const top = sorted[sorted.length - 1];
  return finalizeEvaluation({
    fluencyScore: avg('fluencyScore'),
    lexicalScore: avg('lexicalScore'),
    grammarScore: avg('grammarScore'),
    pronunciationScore: avg('pronunciationScore'),
    transcriptSummary: sorted.map((p) => `Part ${p.partId}: ${p.whatYouSaid}`).join('\n'),
    overallFeedback: sorted.map((p) => p.feedback).filter(Boolean).join(' '),
    strengths: uniq(sorted.flatMap((p) => p.strengths || []), 3),
    improvements: uniq(sorted.flatMap((p) => p.improvements || []), 3),
    sampleC1Upgrade: top?.correctedSample || '',
    partBreakdown: sorted.map((p) => ({
      partId: p.partId,
      partTitle: p.partTitle,
      rawScore: p.rawScore,
      whatYouSaid: p.whatYouSaid,
      mistakes: p.mistakes,
      correctedSample: p.correctedSample,
    })),
  });
}
