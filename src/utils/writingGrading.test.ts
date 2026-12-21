import test from 'node:test';
import assert from 'node:assert/strict';
import { WRITING_QUESTIONS } from '../data/writingQuestions';
import {
  buildWritingAttemptResult,
  buildWritingTaskPromptText,
  cleanWritingResult,
  countWritingWords,
  extractWritingJson,
  getWritingOverallLevel,
  isFalseWritingError,
  locateWritingErrors,
  WRITING_CONVERSION,
} from './writingGrading';
import {
  validateWritingInput,
  WRITING_GRADER_SYSTEM_PROMPT,
  WRITING_SERVER_MAX_BAND,
} from './writingRubric';

test('writing question bank contains 31 Part 1 sets and 40 Task 2 prompts with unique IDs', () => {
  assert.equal(WRITING_QUESTIONS.task1.length, 31);
  assert.equal(WRITING_QUESTIONS.task2.length, 40);

  const p1Ids = new Set(WRITING_QUESTIONS.task1.map((q) => q.id));
  const p2Ids = new Set(WRITING_QUESTIONS.task2.map((q) => q.id));
  assert.equal(p1Ids.size, 31);
  assert.equal(p2Ids.size, 40);

  const sections = new Set(WRITING_QUESTIONS.task2.map((q) => q.section));
  assert.equal(sections.size, 5);

  for (const q1 of WRITING_QUESTIONS.task1) {
    assert.ok(q1.topic.trim().length > 0);
    assert.ok(q1.t11.text.trim().length > 0);
    assert.ok(q1.t12.text.trim().length > 0);
  }
  for (const q2 of WRITING_QUESTIONS.task2) {
    assert.ok(q2.question.trim().length > 0);
    assert.ok(q2.instruction.trim().length > 0);
  }
});

test('0-17 to 0-75 conversion table and CEFR level thresholds match official rubric', () => {
  assert.equal(WRITING_CONVERSION[17], 75);
  assert.equal(WRITING_CONVERSION[12], 57);
  assert.equal(WRITING_CONVERSION[8], 45);
  assert.equal(WRITING_CONVERSION[6], 38);
  assert.equal(WRITING_CONVERSION[5], 32);
  assert.equal(WRITING_CONVERSION[0], 0);

  assert.equal(getWritingOverallLevel(65), 'C1');
  assert.equal(getWritingOverallLevel(57), 'B2');
  assert.equal(getWritingOverallLevel(51), 'B2');
  assert.equal(getWritingOverallLevel(45), 'B1');
  assert.equal(getWritingOverallLevel(38), 'B1');
  assert.equal(getWritingOverallLevel(32), 'Below B1');
  assert.equal(getWritingOverallLevel(0), 'Below B1');
});

test('word counter handles contractions, hyphenated words, and punctuation accurately', () => {
  assert.equal(countWritingWords(''), 0);
  assert.equal(countWritingWords("I'm really happy about our well-known café!"), 7);
  assert.equal(countWritingWords('Don’t forget: 2026-ready plans, please.'), 5);
});

test('isFalseWritingError filters identical entries and slash/or alternatives', () => {
  assert.equal(isFalseWritingError('keep in shape', 'keep in shape.'), true);
  assert.equal(isFalseWritingError('happy', 'glad / happy'), true);
  assert.equal(isFalseWritingError('big', 'large or big'), true);
  assert.equal(isFalseWritingError('go', ''), true);
  assert.equal(isFalseWritingError('goed', 'went'), false);
});

test('locateWritingErrors respects word boundaries, non-overlapping spans, case fallback, and sorting', () => {
  const answer = 'I think i went to skool, and i went home. Yesterday I goed there.';
  const located = locateWritingErrors(answer, [
    { original: 'goed', correction: 'went', type: 'grammar', note: 'irregular verb' },
    { original: 'skool', correction: 'school', type: 'spelling', note: 'spelling' },
    { original: 'i went', correction: 'I went', type: 'punctuation', note: 'capitalize I' },
    { original: 'I went', correction: 'I went', type: 'punctuation', note: 'no-op' },
    { original: 'home', correction: 'house', type: 'vocabulary', note: 'note' },
    { original: 'zz', correction: 'aa', type: 'spelling', note: 'short missing' },
  ]);

  assert.equal(located.length, 5);
  // Located errors sorted by start index; missing errors go last with start === -1
  assert.equal(located[0].original, 'i went');
  assert.equal(located[0].start, answer.indexOf('i went'));
  assert.equal(located[1].original, 'skool');
  assert.equal(located[2].original, 'home');
  assert.equal(located[3].original, 'goed');
  assert.equal(located[4].original, 'zz');
  assert.equal(located[4].start, -1);
  assert.equal(located[0].end > located[0].start, true);
  assert.equal(located[0].end <= located[1].start, true);

  const withMissing = locateWritingErrors('Some short text.', [
    { original: 'missing phrase', correction: 'fixed phrase', type: 'grammar', note: '' },
    { original: 'short', correction: 'brief', type: 'vocabulary', note: '' },
  ]);
  assert.equal(withMissing[0].original, 'short');
  assert.equal(withMissing[1].start, -1);
});

test('cleanWritingResult clamps bands, maps CEFR levels, caps tips, and builds full attempt totals', () => {
  const t11 = cleanWritingResult(
    '1.1',
    {
      band: 9,
      comment: 'Strong informal letter.',
      criteria: {
        task: 'Complete',
        register: 'Natural',
        grammar: 'Accurate',
        vocabulary: 'Good',
        organisation: 'Clear',
      },
      errors: [{ original: 'im', correction: "I'm", type: 'invalid-type', note: 'contraction' }],
      tips: ['Tip 1', 'Tip 2', 'Tip 3', 'Tip 4'],
      confidence: 'high',
    },
    'Hi Sam, im happy to hear from you!'
  );
  assert.equal(t11.band, 5);
  assert.equal(t11.max_band, 5);
  assert.equal(t11.level, 'B2 or above');
  assert.equal(t11.errors[0].type, 'grammar');
  assert.equal(t11.tips.length, 3);

  const t12 = cleanWritingResult(
    '1.2',
    { band: -2, comment: 'No attempt.' },
    'test'
  );
  assert.equal(t12.band, 0);
  assert.equal(t12.level, 'No attempt');

  const t2 = cleanWritingResult(
    '2',
    { band: 4, comment: 'Higher B2 essay.' },
    'Education matters a lot in modern society.'
  );
  assert.equal(t2.band, 4);
  assert.equal(t2.level, 'Higher B2');

  const full = buildWritingAttemptResult('full', 'en', 'p1-01', 'p2-01', [t11, t12, t2]);
  assert.equal(full.total, 9);
  assert.equal(full.max_total, 17);
  assert.equal(full.standard_score, 49);
  assert.equal(full.overall_level, 'B1');
});

test('buildWritingTaskPromptText formats Task 1.1, Task 1.2, and Task 2 clearly', () => {
  const q1 = WRITING_QUESTIONS.task1[0];
  const p11 = buildWritingTaskPromptText('1.1', q1);
  assert.ok(p11.includes('Task 1.1:'));
  assert.ok(p11.includes(q1.t11.text));

  const p12 = buildWritingTaskPromptText('1.2', q1);
  assert.ok(p12.includes('Task 1.2:'));
  assert.ok(p12.includes(q1.t12.text));

  const q2 = WRITING_QUESTIONS.task2[0];
  const p2 = buildWritingTaskPromptText('2', q2);
  assert.ok(p2.includes(q2.frame));
  assert.ok(p2.includes(q2.question));
  assert.ok(p2.includes(q2.instruction));
});

test('extractWritingJson strips markdown fences cleanly', () => {
  const parsed = extractWritingJson('```json\n{"band":4,"tips":[]}\n```') as { band: number };
  assert.equal(parsed.band, 4);
});

test('writingRubric exports complete official system prompt and validates API payloads', () => {
  assert.equal(WRITING_SERVER_MAX_BAND['1.1'], 5);
  assert.equal(WRITING_SERVER_MAX_BAND['1.2'], 6);
  assert.equal(WRITING_SERVER_MAX_BAND['2'], 6);
  assert.ok(WRITING_GRADER_SYSTEM_PROMPT.length > 15000);
  assert.ok(WRITING_GRADER_SYSTEM_PROMPT.includes('Sample 1'));
  assert.ok(WRITING_GRADER_SYSTEM_PROMPT.includes('Sample 2'));
  assert.ok(!/claude/i.test(WRITING_GRADER_SYSTEM_PROMPT));

  assert.equal(validateWritingInput(null).ok, false);
  assert.equal(
    validateWritingInput({ task: '3', lang: 'en', promptText: 'p', answer: 'hi' }).ok,
    false
  );
  assert.equal(
    validateWritingInput({ task: '1.1', lang: 'en', promptText: 'p', answer: '   ' }).ok,
    false
  );
  const ok = validateWritingInput({
    task: '1.2',
    lang: 'uz',
    promptText: 'Write a formal letter',
    answer: 'Dear Sir or Madam, I am writing regarding the timetable.',
    wordCount: 10,
  });
  assert.equal(ok.ok, true);
});
