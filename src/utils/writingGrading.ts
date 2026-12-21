import type {
  WritingAttemptResult,
  WritingConfidence,
  WritingCriteriaFeedback,
  WritingErrorItem,
  WritingErrorType,
  WritingGradeApiRawResponse,
  WritingHistoryEntry,
  WritingLanguage,
  WritingPart1Question,
  WritingPracticeMode,
  WritingRawErrorItem,
  WritingTask2Question,
  WritingTaskId,
  WritingTaskResult,
} from '../types/writing';
import { translateWriting, WRITING_TARGETS } from '../data/writingI18n';

export const WRITING_MAX_BAND: Record<WritingTaskId, number> = {
  '1.1': 5,
  '1.2': 6,
  '2': 6,
};

export const WRITING_LEVELS: Record<WritingTaskId, Record<number, string>> = {
  '1.1': {
    5: 'B2 or above',
    4: 'Higher B1',
    3: 'Lower B1',
    2: 'A2',
    1: 'A1 or lower',
    0: 'No attempt',
  },
  '1.2': {
    6: 'C2',
    5: 'C1',
    4: 'Higher B2',
    3: 'Lower B2',
    2: 'B1',
    1: 'A2',
    0: 'No attempt',
  },
  '2': {
    6: 'C2',
    5: 'C1',
    4: 'Higher B2',
    3: 'Lower B2',
    2: 'B1',
    1: 'A2',
    0: 'No attempt',
  },
};

export const WRITING_CONVERSION: Record<number, number> = {
  17: 75,
  16: 72,
  15: 67,
  14: 63,
  13: 61,
  12: 57,
  11: 54,
  10: 51,
  9: 49,
  8: 45,
  7: 42,
  6: 38,
  5: 32,
  4: 26,
  3: 21,
  2: 15,
  1: 11,
  0: 0,
};

export const WRITING_WORD_RE = /[A-Za-z0-9’']+(?:-[A-Za-z0-9]+)*/g;

const VALID_ERROR_TYPES: WritingErrorType[] = [
  'grammar',
  'vocabulary',
  'spelling',
  'punctuation',
  'register',
];

const VALID_CONFIDENCE: WritingConfidence[] = ['high', 'medium', 'low'];

export const WRITING_HISTORY_KEY = 'mlwc:history:v1';
export const WRITING_LANG_KEY = 'mlwc_lang';

export function countWritingWords(text: string): number {
  if (!text) return 0;
  return (text.match(WRITING_WORD_RE) || []).length;
}

export function getWritingOverallLevel(standardScore: number): string {
  if (standardScore >= 65) return 'C1';
  if (standardScore >= 51) return 'B2';
  if (standardScore >= 38) return 'B1';
  return 'Below B1';
}

export function getWritingLevelText(level: string, lang: WritingLanguage): string {
  return level === 'Below B1' ? translateWriting(lang, 'levelNone') : level;
}

export function getWritingModeLabel(
  mode: WritingPracticeMode,
  lang: WritingLanguage
): string {
  if (mode === '1.1') return translateWriting(lang, 'm11');
  if (mode === '1.2') return translateWriting(lang, 'm12');
  if (mode === '2') return translateWriting(lang, 'm2');
  return translateWriting(lang, 'mfull');
}

export function getWritingTaskKindLabel(
  task: WritingTaskId,
  lang: WritingLanguage
): string {
  if (task === '1.1') return translateWriting(lang, 'informal');
  if (task === '1.2') return translateWriting(lang, 'formal');
  return translateWriting(lang, 'post');
}

export function tasksForWritingMode(mode: WritingPracticeMode): WritingTaskId[] {
  return mode === 'full' ? ['1.1', '1.2', '2'] : [mode];
}

export function buildWritingTaskPromptText(
  task: WritingTaskId,
  question: WritingPart1Question | WritingTask2Question
): string {
  if (task === '2') {
    const q2 = question as WritingTask2Question;
    return `${q2.frame}\n${q2.question}\n${q2.instruction}`;
  }
  const q1 = question as WritingPart1Question;
  const parts: string[] = [];
  if (q1.intro) parts.push(q1.intro);
  parts.push(...q1.message);
  const tk = task === '1.1' ? q1.t11 : q1.t12;
  parts.push(`Task ${task}: ${tk.text}`);
  for (const point of tk.points) {
    parts.push('- ' + point);
  }
  return parts.join('\n');
}

export function extractWritingJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```(?:json)?|```$/gm, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end < start) {
    throw new Error('No JSON object found in model output');
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function isFalseWritingError(orig: string, corr: string): boolean {
  const norm = (x: string) =>
    String(x || '')
      .trim()
      .replace(/^[.,;:!?]+|[.,;:!?]+$/g, '')
      .replace(/\s+/g, ' ');
  const corrTrimmed = String(corr || '').trim();
  if (!corrTrimmed) return true;
  const options = corrTrimmed.split(/\s*(?:\/|\bor\b)\s*/).map(norm);
  return options.includes(norm(orig));
}

export function locateWritingErrors(
  answer: string,
  errors?: WritingRawErrorItem[]
): WritingErrorItem[] {
  const used: Array<[number, number]> = [];
  const out: WritingErrorItem[] = [];

  for (const e of (errors || []).slice(0, 10)) {
    const orig = String(e.original || '').trim();
    const corr = String(e.correction || '').trim();
    if (!orig || isFalseWritingError(orig, corr)) continue;

    let start = -1;
    const pre = /^\w/.test(orig) ? '(?<![\\w])' : '';
    const post = /\w$/.test(orig) ? '(?![\\w])' : '';

    for (const flags of ['g', 'gi'] as const) {
      const re = new RegExp(pre + escapeRegex(orig) + post, flags);
      let m: RegExpExecArray | null;
      while ((m = re.exec(answer)) !== null) {
        if (!used.some(([a, b]) => m!.index < b && m!.index + orig.length > a)) {
          start = m.index;
          break;
        }
      }
      if (start !== -1) break;
    }

    if (start === -1 && orig.length >= 4) {
      const i = answer.indexOf(orig);
      if (i !== -1 && !used.some(([a, b]) => i < b && i + orig.length > a)) {
        start = i;
      }
    }

    if (start !== -1) {
      used.push([start, start + orig.length]);
    }

    const type: WritingErrorType = VALID_ERROR_TYPES.includes(
      e.type as WritingErrorType
    )
      ? (e.type as WritingErrorType)
      : 'grammar';

    out.push({
      original: orig,
      correction: corr,
      type,
      note: String(e.note || '').trim(),
      start,
      end: start === -1 ? -1 : start + orig.length,
    });
  }

  return out.sort(
    (a, b) =>
      Number(a.start === -1) - Number(b.start === -1) || a.start - b.start
  );
}

export function cleanWritingResult(
  task: WritingTaskId,
  raw: Partial<WritingGradeApiRawResponse>,
  answer: string
): WritingTaskResult {
  const maxBand = WRITING_MAX_BAND[task];
  let band = Math.round(Number(raw.band) || 0);
  band = Math.max(0, Math.min(maxBand, band));

  const crit = raw.criteria || ({} as Partial<WritingCriteriaFeedback>);
  const criteria: WritingCriteriaFeedback = {
    task: String(crit.task || '').trim(),
    register: String(crit.register || '').trim(),
    grammar: String(crit.grammar || '').trim(),
    vocabulary: String(crit.vocabulary || '').trim(),
    organisation: String(crit.organisation || '').trim(),
  };

  const confidence: WritingConfidence = VALID_CONFIDENCE.includes(
    raw.confidence as WritingConfidence
  )
    ? (raw.confidence as WritingConfidence)
    : 'medium';

  return {
    task,
    band,
    max_band: maxBand,
    level: WRITING_LEVELS[task][band] ?? 'No attempt',
    comment: String(raw.comment || '').trim(),
    criteria,
    errors: locateWritingErrors(answer, raw.errors),
    tips: Array.isArray(raw.tips)
      ? raw.tips.map((x) => String(x).trim()).filter(Boolean).slice(0, 3)
      : [],
    confidence,
    word_count: countWritingWords(answer),
    target: WRITING_TARGETS.en[task],
    answer,
  };
}

export function buildWritingAttemptResult(
  mode: WritingPracticeMode,
  lang: WritingLanguage,
  part1Id: string | null,
  task2Id: string | null,
  gradedTasks: WritingTaskResult[]
): WritingAttemptResult {
  const result: WritingAttemptResult = {
    id: Date.now(),
    mode,
    lang,
    part1_id: mode === '2' ? null : part1Id,
    task2_id: mode === '1.1' || mode === '1.2' ? null : task2Id,
    tasks: gradedTasks,
  };

  if (mode === 'full') {
    const total = gradedTasks.reduce((sum, item) => sum + item.band, 0);
    const clampedTotal = Math.max(0, Math.min(17, total));
    const standardScore = WRITING_CONVERSION[clampedTotal] ?? 0;
    result.total = clampedTotal;
    result.max_total = 17;
    result.standard_score = standardScore;
    result.overall_level = getWritingOverallLevel(standardScore);
  }

  return result;
}

export function formatWritingCopySummary(
  result: WritingAttemptResult
): string {
  const lang = result.lang;
  const lines: string[] = [
    `${translateWriting(lang, 'brand')}: ${getWritingModeLabel(result.mode, lang)}`,
  ];

  if (result.mode === 'full' && result.total !== undefined && result.standard_score !== undefined && result.overall_level) {
    lines.push(
      `${result.total}/17, ${translateWriting(lang, 'standard')} ${result.standard_score}, ${getWritingLevelText(result.overall_level, lang)}`
    );
  }

  for (const taskRes of result.tasks) {
    lines.push(
      '',
      `${translateWriting(lang, 'taskWord')} ${taskRes.task}: ${taskRes.band}/${taskRes.max_band} (${getWritingLevelText(taskRes.level, lang)})`,
      taskRes.comment,
      ...taskRes.errors.map((e) => `- ${e.original} -> ${e.correction}`)
    );
  }

  return lines.join('\n');
}

export function writingDraftKey(
  p1Id: string | null,
  p2Id: string | null,
  task: WritingTaskId
): string {
  return `mlwc:${p1Id}:${p2Id}:${task}`;
}

export function loadWritingDraft(
  p1Id: string | null,
  p2Id: string | null,
  task: WritingTaskId
): string {
  try {
    return window.sessionStorage.getItem(writingDraftKey(p1Id, p2Id, task)) || '';
  } catch {
    return '';
  }
}

export function saveWritingDraft(
  p1Id: string | null,
  p2Id: string | null,
  task: WritingTaskId,
  value: string
): void {
  try {
    window.sessionStorage.setItem(writingDraftKey(p1Id, p2Id, task), value);
  } catch {
    // Storage quota full or unavailable in private browsing
  }
}

export function loadWritingLang(): WritingLanguage {
  try {
    const saved = window.localStorage.getItem(WRITING_LANG_KEY);
    return saved === 'uz' ? 'uz' : 'en';
  } catch {
    return 'en';
  }
}

export function saveWritingLang(lang: WritingLanguage): void {
  try {
    window.localStorage.setItem(WRITING_LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function loadWritingHistory(): WritingHistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(WRITING_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WritingHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveWritingHistoryEntry(
  result: WritingAttemptResult
): WritingHistoryEntry[] {
  const all = loadWritingHistory().filter((item) => item.id !== result.id);
  const next: WritingHistoryEntry[] = [
    { id: result.id, created: new Date().toISOString(), result },
    ...all,
  ].slice(0, 30);
  try {
    window.localStorage.setItem(WRITING_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function clearWritingHistory(): void {
  try {
    window.localStorage.removeItem(WRITING_HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
}
