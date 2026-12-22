import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeAnswer,
  isAnswerCorrect,
  calculateMultilevelBand,
  evaluateTestSession,
  pickRandomPartTest,
  buildFullReadingTest,
  getQuestionKey,
  formatTimer,
} from './scoring';
import {
  FULL_READING_MOCK_PARTS,
  FULL_READING_MOCK_2_PARTS,
  FULL_READING_MOCK_EXAMS,
  READING_PART_TESTS,
} from '../data/readingTests';

test('normalizeAnswer trims, collapses whitespace, removes punctuation, and lowercases', () => {
  assert.equal(normalizeAnswer('  Neighborhood. '), 'neighborhood');
  assert.equal(normalizeAnswer('  walk!'), 'walk');
  assert.equal(normalizeAnswer('B'), 'b');
  assert.equal(normalizeAnswer(''), '');
});

test('isAnswerCorrect matches case-insensitively and supports multiple accepted answers', () => {
  assert.equal(isAnswerCorrect('Neighborhood', ['neighborhood', 'neighbourhood']), true);
  assert.equal(isAnswerCorrect('neighbourhood ', ['neighborhood', 'neighbourhood']), true);
  assert.equal(isAnswerCorrect('suburb', ['neighborhood', 'neighbourhood']), false);
  assert.equal(isAnswerCorrect('', ['A']), false);
});

test('calculateMultilevelBand maps accuracy to Uzbekistan Multilevel 0-75 scale and CEFR bands', () => {
  const c1 = calculateMultilevelBand(33, 35);
  assert.equal(c1.cefrLevel, 'C1');
  assert.ok(c1.scaledScore >= 65);

  const b2 = calculateMultilevelBand(26, 35);
  assert.equal(b2.cefrLevel, 'B2');
  assert.ok(b2.scaledScore >= 51 && b2.scaledScore < 65);

  const b1 = calculateMultilevelBand(20, 35);
  assert.equal(b1.cefrLevel, 'B1');
  assert.ok(b1.scaledScore >= 38 && b1.scaledScore < 51);

  const below = calculateMultilevelBand(10, 35);
  assert.equal(below.cefrLevel, 'Below B1');
});

test('buildFullReadingTest assembles all 5 parts totalling 35 questions in official order', () => {
  const fullTest = buildFullReadingTest(READING_PART_TESTS, 'official_set_1');
  assert.equal(fullTest.length, 5);
  assert.deepEqual(
    fullTest.map((p) => p.partNumber),
    [1, 2, 3, 4, 5]
  );

  const totalQuestions = fullTest.reduce((acc, p) => acc + p.questions.length, 0);
  assert.equal(totalQuestions, 35);

  // Verify canonical question numbering 1..35
  const canonicalNums = fullTest.flatMap((p) => p.questions.map((q) => q.canonicalNumber));
  const expectedNums = Array.from({ length: 35 }, (_, i) => i + 1);
  assert.deepEqual(canonicalNums, expectedNums);
});

test('FULL_READING_MOCK_EXAMS (Mock 1, Mock 2, Mock 4, and Mock 5) each contain 35 questions across Parts 1-5 and do not overlap with separated Part 1-5 tests', () => {
  assert.equal(FULL_READING_MOCK_EXAMS.length, 4);
  assert.equal(FULL_READING_MOCK_PARTS.length, 5);
  assert.equal(FULL_READING_MOCK_2_PARTS.length, 5);

  const separatedIds = new Set(READING_PART_TESTS.map((t) => t.id));

  for (const exam of FULL_READING_MOCK_EXAMS) {
    assert.equal(exam.parts.length, 5);
    assert.deepEqual(
      exam.parts.map((p) => p.partNumber),
      [1, 2, 3, 4, 5]
    );

    for (const mockPart of exam.parts) {
      assert.equal(separatedIds.has(mockPart.id), false);
    }

    const canonicalNums = exam.parts.flatMap((p) =>
      p.questions.map((q) => q.canonicalNumber)
    );
    assert.deepEqual(
      canonicalNums,
      Array.from({ length: 35 }, (_, i) => i + 1)
    );

    // Verify all 35 answers evaluate to 35/35 (75/75 C1)
    const perfectAnswers: Record<string, string> = {};
    for (const part of exam.parts) {
      for (const q of part.questions) {
        perfectAnswers[getQuestionKey(part.id, q.id)] = q.acceptedAnswers[0];
      }
    }
    const summary = evaluateTestSession(
      exam.parts,
      perfectAnswers,
      1800,
      'full_test',
      `${exam.title} (Parts 1–5)`
    );
    assert.equal(summary.correctCount, 35);
    assert.equal(summary.totalQuestions, 35);
    assert.equal(summary.scaledScore, 75);
    assert.equal(summary.cefrLevel, 'C1');
    assert.equal(summary.title, `${exam.title} (Parts 1–5)`);
  }

  // Explicitly verify Full Reading Mock Test 4 against the user's 1-35 answer key screenshot
  const mock4 = FULL_READING_MOCK_EXAMS.find((e) => e.id === 'full-reading-mock-4')!;
  assert.ok(mock4);
  const officialKeyByCanonical: Record<number, string> = {
    1: 'Air',
    2: 'Countries',
    3: 'People',
    4: 'Pollution',
    5: 'Fossil',
    6: 'Energy',
    7: 'A',
    8: 'F',
    9: 'D',
    10: 'C',
    11: 'E',
    12: 'G',
    13: 'J',
    14: 'H',
    15: 'C',
    16: 'H',
    17: 'A',
    18: 'G',
    19: 'D',
    20: 'B',
    21: 'B',
    22: 'A',
    23: 'A',
    24: 'B',
    25: 'A',
    26: 'C',
    27: 'B',
    28: 'A',
    29: 'B',
    30: 'unexplored',
    31: 'disease',
    32: 'declined',
    33: 'stagnant',
    34: 'C',
    35: 'D',
  };

  const mock4Answers: Record<string, string> = {};
  for (const part of mock4.parts) {
    for (const q of part.questions) {
      mock4Answers[getQuestionKey(part.id, q.id)] =
        officialKeyByCanonical[q.canonicalNumber];
    }
  }

  const mock4Eval = evaluateTestSession(
    mock4.parts,
    mock4Answers,
    2100,
    'full_test',
    mock4.title
  );
  assert.equal(mock4Eval.correctCount, 35);
  assert.equal(mock4Eval.totalQuestions, 35);
  assert.equal(mock4Eval.scaledScore, 75);
  assert.equal(mock4Eval.cefrLevel, 'C1');

  // Explicitly verify Full Reading Mock Test 5 against the user's 1-35 answer key screenshot
  const mock5 = FULL_READING_MOCK_EXAMS.find((e) => e.id === 'full-reading-mock-5')!;
  assert.ok(mock5);
  const mock5OfficialKey: Record<number, string> = {
    1: 'GO',
    2: 'FOOTBALL',
    3: 'TICKETS',
    4: 'CLUB',
    5: 'COST',
    6: 'MATCH',
    7: 'J',
    8: 'F',
    9: 'B',
    10: 'E',
    11: 'G',
    12: 'H',
    13: 'C',
    14: 'A',
    15: 'H',
    16: 'G',
    17: 'F',
    18: 'A',
    19: 'B',
    20: 'C',
    21: 'B',
    22: 'C',
    23: 'A',
    24: 'B',
    25: 'A',
    26: 'C',
    27: 'B',
    28: 'B',
    29: 'A',
    30: 'HEALTHY',
    31: 'ERROR',
    32: 'ACID',
    33: 'PELICANS',
    34: 'A',
    35: 'B',
  };

  const mock5Answers: Record<string, string> = {};
  for (const part of mock5.parts) {
    for (const q of part.questions) {
      mock5Answers[getQuestionKey(part.id, q.id)] =
        mock5OfficialKey[q.canonicalNumber];
    }
  }

  const mock5Eval = evaluateTestSession(
    mock5.parts,
    mock5Answers,
    2100,
    'full_test',
    mock5.title
  );
  assert.equal(mock5Eval.correctCount, 35);
  assert.equal(mock5Eval.totalQuestions, 35);
  assert.equal(mock5Eval.percentage, 100);
  assert.equal(mock5Eval.scaledScore, 75);
  assert.equal(mock5Eval.cefrLevel, 'C1');
});

test('Part 1 bank contains all 11 official Part 1 tests with 6 inline gaps each and pickRandomPartTest avoids immediate repeats', () => {
  const p1Tests = READING_PART_TESTS.filter((t) => t.partNumber === 1);
  assert.equal(p1Tests.length, 11);

  for (const p1 of p1Tests) {
    assert.equal(p1.questions.length, 6);
    const fullText = p1.passageParagraphs.map((p) => p.text).join(' ');
    for (let gapNum = 1; gapNum <= 6; gapNum++) {
      assert.equal(fullText.includes(`{{${gapNum}}}`), true, `Missing {{${gapNum}}} in ${p1.id}`);
    }
  }

  const firstId = p1Tests[0].id;
  for (let i = 0; i < 10; i++) {
    const picked = pickRandomPartTest(READING_PART_TESTS, 1, firstId);
    assert.notEqual(picked.id, firstId);
    assert.equal(picked.partNumber, 1);
  }
});

test('evaluateTestSession grades uploaded Part 3 Pedestrians Only test accurately', () => {
  const part3 = READING_PART_TESTS.find((t) => t.id === 'p3-set1-pedestrians')!;
  assert.ok(part3);

  const answers: Record<string, string> = {
    [getQuestionKey(part3.id, 1)]: 'F',
    [getQuestionKey(part3.id, 2)]: 'D',
    [getQuestionKey(part3.id, 3)]: 'A',
    [getQuestionKey(part3.id, 4)]: 'G',
    [getQuestionKey(part3.id, 5)]: 'C',
    [getQuestionKey(part3.id, 6)]: 'H',
  };

  const result = evaluateTestSession([part3], answers, 420, 'part_random');
  assert.equal(result.correctCount, 6);
  assert.equal(result.totalQuestions, 6);
  assert.equal(result.percentage, 100);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 2 bank contains all 11 official Part 2 tests with 8 questions and 10 options (A-J) each', () => {
  const p2Tests = READING_PART_TESTS.filter((t) => t.partNumber === 2);
  assert.equal(p2Tests.length, 11);

  for (const p2 of p2Tests) {
    assert.equal(p2.questions.length, 8, `Expected 8 questions in ${p2.id}`);
    assert.equal(p2.matchingTexts?.length, 10, `Expected 10 matching options in ${p2.id}`);

    // Verify all 8 questions evaluate to 8/8 (100%)
    const answers: Record<string, string> = {};
    for (const q of p2.questions) {
      answers[getQuestionKey(p2.id, q.id)] = q.acceptedAnswers[0];
    }
    const summary = evaluateTestSession([p2], answers, 300, 'part_random');
    assert.equal(summary.correctCount, 8);
    assert.equal(summary.totalQuestions, 8);
    assert.equal(summary.percentage, 100);
  }
});

test('formatTimer renders zero-padded MM:SS', () => {
  assert.equal(formatTimer(3600), '60:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(0), '00:00');
});

import { SPEAKING_MOCK_TESTS } from '../data/speakingTests';
import {
  CANONICAL_SAMPLE_RATE,
  AI_EVAL_SAMPLE_RATE,
  createBeepSamples,
  stitchSpeakingExamWav,
  buildCompactAiEvaluationWav,
} from './speakingAudio';

test('SPEAKING_MOCK_TESTS has 3 complete mocks with 8 steps each (Part 1.1, 1.2, 2, 3) and stitchSpeakingExamWav builds a valid RIFF WAVE file', () => {
  assert.equal(SPEAKING_MOCK_TESTS.length, 3);

  for (const mock of SPEAKING_MOCK_TESTS) {
    assert.equal(mock.steps.length, 8);
    assert.deepEqual(
      mock.steps.map((s) => s.partId),
      ['1.1', '1.1', '1.1', '1.2', '1.2', '1.2', '2', '3']
    );
    assert.deepEqual(
      mock.steps.map((s) => s.speakingSeconds),
      [30, 30, 30, 45, 30, 30, 120, 120]
    );
  }

  // Verify single-file WAV stitching (Question + Beep + User Answer)
  const q1 = createBeepSamples(CANONICAL_SAMPLE_RATE, 440, 0.2);
  const a1 = createBeepSamples(CANONICAL_SAMPLE_RATE, 520, 0.3);
  const q2 = createBeepSamples(CANONICAL_SAMPLE_RATE, 440, 0.2);
  const a2 = createBeepSamples(CANONICAL_SAMPLE_RATE, 520, 0.3);

  const wavBuf = stitchSpeakingExamWav(
    [
      { questionPcm: q1, answerPcm: a1 },
      { questionPcm: q2, answerPcm: a2 },
    ],
    CANONICAL_SAMPLE_RATE
  );

  assert.ok(wavBuf.byteLength > 44);
  const view = new DataView(wavBuf);
  const riff = String.fromCharCode(
    view.getUint8(0),
    view.getUint8(1),
    view.getUint8(2),
    view.getUint8(3)
  );
  const wave = String.fromCharCode(
    view.getUint8(8),
    view.getUint8(9),
    view.getUint8(10),
    view.getUint8(11)
  );
  assert.equal(riff, 'RIFF');
  assert.equal(wave, 'WAVE');
  assert.equal(view.getUint32(24, true), CANONICAL_SAMPLE_RATE);

  // Verify buildCompactAiEvaluationWav downsamples to 8kHz and stays < 6MB even for max 435s of audio
  const fullLengthStepAnswers = [30, 30, 30, 45, 30, 30, 120, 120].map(
    (sec) => ({
      answerPcm: new Float32Array(CANONICAL_SAMPLE_RATE * sec),
    })
  );
  const compactWav = buildCompactAiEvaluationWav(
    fullLengthStepAnswers,
    CANONICAL_SAMPLE_RATE,
    AI_EVAL_SAMPLE_RATE
  );
  const compactView = new DataView(compactWav);
  assert.equal(compactView.getUint32(24, true), AI_EVAL_SAMPLE_RATE);
  assert.ok(
    compactWav.byteLength < 6_000_000,
    `Expected compact WAV < 6MB, got ${compactWav.byteLength}`
  );
});

test('Part 4 The Invention of the Doorbell (Test 46) has 5 paragraphs and 7 questions (Q25-31) that evaluate to 100%', () => {
  const doorbellTest = READING_PART_TESTS.find(
    (t) => t.id === 'p4-set4-invention-of-the-doorbell'
  );
  assert.ok(doorbellTest, 'Expected p4-set4-invention-of-the-doorbell to exist');
  assert.equal(doorbellTest.partNumber, 4);
  assert.equal(doorbellTest.passageParagraphs.length, 5);
  assert.equal(doorbellTest.questions.length, 7);
  assert.deepEqual(
    doorbellTest.questions.map((q) => q.canonicalNumber),
    [25, 26, 27, 28, 29, 30, 31]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(doorbellTest.id, 1)]: 'B',
    [getQuestionKey(doorbellTest.id, 2)]: 'B',
    [getQuestionKey(doorbellTest.id, 3)]: 'B',
    [getQuestionKey(doorbellTest.id, 4)]: 'A',
    [getQuestionKey(doorbellTest.id, 5)]: 'B',
    [getQuestionKey(doorbellTest.id, 6)]: 'A',
    [getQuestionKey(doorbellTest.id, 7)]: 'C',
  };

  const result = evaluateTestSession([doorbellTest], answers, 360, 'part_random');
  assert.equal(result.correctCount, 7);
  assert.equal(result.totalQuestions, 7);
  assert.equal(result.percentage, 100);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 3 Science Under Scrutiny (7-8 November) has 8 headings (A-H) and 6 paragraphs (Q15-20) matching official answer key E, C, H, A, D, G', () => {
  const scienceTest = READING_PART_TESTS.find(
    (t) => t.id === 'p3-set3-science-under-scrutiny'
  );
  assert.ok(scienceTest, 'Expected p3-set3-science-under-scrutiny to exist');
  assert.equal(scienceTest.partNumber, 3);
  assert.equal(scienceTest.headingsList?.length, 8);
  assert.equal(scienceTest.passageParagraphs.length, 6);
  assert.equal(scienceTest.questions.length, 6);
  assert.deepEqual(
    scienceTest.questions.map((q) => q.canonicalNumber),
    [15, 16, 17, 18, 19, 20]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(scienceTest.id, 1)]: 'E',
    [getQuestionKey(scienceTest.id, 2)]: 'C',
    [getQuestionKey(scienceTest.id, 3)]: 'H',
    [getQuestionKey(scienceTest.id, 4)]: 'A',
    [getQuestionKey(scienceTest.id, 5)]: 'D',
    [getQuestionKey(scienceTest.id, 6)]: 'G',
  };

  const result = evaluateTestSession([scienceTest], answers, 300, 'part_random');
  assert.equal(result.correctCount, 6);
  assert.equal(result.totalQuestions, 6);
  assert.equal(result.percentage, 100);
  assert.equal(result.cefrLevel, 'C1');
});

test('speakingProsodyEvaluator shrinks WAV and produces valid 0-75 Uzbekistan Multilevel AI speaking evaluation without throwing on any WAV input', async () => {
  const { encodePcmToWavBuffer } = await import('./speakingAudio');
  const { buildAcousticFallbackEvaluation, shrinkWavForUpstreamApi } =
    await import('./speakingProsodyEvaluator');

  const sampleRate = 8000;
  const totalSamples = sampleRate * 8; // 8 seconds of simulated modulated speech
  const pcm = new Float32Array(totalSamples);
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const syllableEnvelope = 0.5 + 0.45 * Math.sin(2 * Math.PI * 2.6 * t);
    const carrier =
      0.5 * Math.sin(2 * Math.PI * 210 * t) +
      0.3 * Math.sin(2 * Math.PI * 620 * t);
    pcm[i] = syllableEnvelope * carrier * 0.4;
  }

  const wavBuf = encodePcmToWavBuffer(pcm, sampleRate);
  const base64 = Buffer.from(wavBuf).toString('base64');
  const shrunk = shrinkWavForUpstreamApi(base64, 64_000);
  assert.ok(shrunk.length > 44);

  const evaluation = buildAcousticFallbackEvaluation(
    base64,
    'Speaking Mock Test 1',
    [{ partTitle: 'Part 1.1', promptText: 'Tell me about your hometown.' }]
  );

  assert.ok(
    evaluation.overallScaledScore >= 38 && evaluation.overallScaledScore <= 75
  );
  assert.equal(evaluation.partBreakdown?.length, 4);
});

test('FULL_LISTENING_MOCK_EXAMS[0] (Full Listening Mock Test 1) has 6 parts (35 questions) and grades official key + accepted variants to 35/35 C1', async () => {
  const { FULL_LISTENING_MOCK_EXAMS } = await import('../data/listeningTests');
  const { evaluateListeningSession, getListeningQuestionKey } = await import(
    './scoring'
  );

  assert.equal(FULL_LISTENING_MOCK_EXAMS.length, 2);
  const exam = FULL_LISTENING_MOCK_EXAMS[0];
  assert.equal(exam.id, 'listening-mock-1');
  assert.equal(exam.parts.length, 6);
  assert.equal(exam.totalQuestions, 35);

  const canonicalNums = exam.parts.flatMap((p) =>
    p.questions.map((q) => q.canonicalNumber)
  );
  assert.deepEqual(
    canonicalNums,
    Array.from({ length: 35 }, (_, i) => i + 1)
  );

  // Official answer key from uploaded LISTENING key image
  const officialKey: Record<number, string> = {
    1: 'A',
    2: 'C',
    3: 'B',
    4: 'B',
    5: 'C',
    6: 'C',
    7: 'C',
    8: 'C',
    9: 'PET',
    10: 'CLEANERS',
    11: 'MAGAZINE',
    12: '10.30 PM',
    13: "CHILDREN'S THEATRE",
    14: 'TICKET',
    15: 'E',
    16: 'H',
    17: 'A',
    18: 'G',
    19: 'C',
    20: 'C',
    21: 'J',
    22: 'H',
    23: 'F',
    24: 'B',
    25: 'C',
    26: 'B',
    27: 'A',
    28: 'C',
    29: 'A',
    30: 'SCRUTINY',
    31: 'RECOGNITION',
    32: 'LIFE EXPECTANCY',
    33: 'HEALTH',
    34: 'OPTIMISTIC',
    35: 'DEMANDS',
  };

  const userAnswers: Record<string, string> = {};
  for (let n = 1; n <= 35; n++) {
    userAnswers[getListeningQuestionKey(exam.id, n)] = officialKey[n];
  }

  const evalExact = evaluateListeningSession(exam, userAnswers, 1850);
  assert.equal(evalExact.section, 'listening');
  assert.equal(evalExact.correctCount, 35);
  assert.equal(evalExact.totalQuestions, 35);
  assert.equal(evalExact.percentage, 100);
  assert.equal(evalExact.scaledScore, 75);
  assert.equal(evalExact.cefrLevel, 'C1');
  assert.equal(evalExact.partBreakdowns.length, 6);

  // Verify sheet-typo variants & alternative time formats also score 100%
  userAnswers[getListeningQuestionKey(exam.id, 12)] = '22.30';
  userAnswers[getListeningQuestionKey(exam.id, 13)] = "children's theater";
  userAnswers[getListeningQuestionKey(exam.id, 30)] = 'scrutinity';
  userAnswers[getListeningQuestionKey(exam.id, 32)] = 'life expectacy';

  const evalVariants = evaluateListeningSession(exam, userAnswers, 1900);
  assert.equal(evalVariants.correctCount, 35);
  assert.equal(evalVariants.scaledScore, 75);

  // Verify single-part evaluation (Part 4 Stadium Museum Map, Q20-23)
  const part4Eval = evaluateListeningSession(exam, userAnswers, 240, 4);
  assert.equal(part4Eval.totalQuestions, 4);
  assert.equal(part4Eval.correctCount, 4);
  assert.equal(part4Eval.mode, 'part_random');
});

test('FULL_LISTENING_MOCK_EXAMS[1] (Full Listening Mock 2) has 6 parts (35 questions), real street map config, and grades verified key + variants to 35/35 C1', async () => {
  const { FULL_LISTENING_MOCK_EXAMS } = await import('../data/listeningTests');
  const { evaluateListeningSession, getListeningQuestionKey } = await import(
    './scoring'
  );

  const exam = FULL_LISTENING_MOCK_EXAMS[1];
  assert.ok(exam, 'Expected Full Listening Mock 2 at index 1');
  assert.equal(exam.id, 'listening-mock-2');
  assert.equal(exam.title, 'Full Listening Mock 2');
  assert.equal(exam.parts.length, 6);
  assert.equal(exam.totalQuestions, 35);

  const canonicalNums = exam.parts.flatMap((p) =>
    p.questions.map((q) => q.canonicalNumber)
  );
  assert.deepEqual(
    canonicalNums,
    Array.from({ length: 35 }, (_, i) => i + 1)
  );

  // Verify Part 3 has 4 speakers (Q15-18) and Part 4 has 5 items (Q19-23) with street map image
  const part3 = exam.parts.find((p) => p.partNumber === 3)!;
  const part4 = exam.parts.find((p) => p.partNumber === 4)!;
  assert.equal(part3.questions.length, 4);
  assert.equal(part4.questions.length, 5);
  assert.equal(
    part4.mapConfig?.imageUrl,
    '/assets/aistudio/listening_mock_2_map.png'
  );

  const verifiedKey: Record<number, string> = {
    1: 'C',
    2: 'C',
    3: 'C',
    4: 'B',
    5: 'A',
    6: 'A',
    7: 'A',
    8: 'A',
    9: 'shopping',
    10: 'bags',
    11: 'charity',
    12: 'environmental',
    13: 'rivers',
    14: 'neighbour',
    15: 'E',
    16: 'C',
    17: 'A',
    18: 'G',
    19: 'C',
    20: 'G',
    21: 'F',
    22: 'A',
    23: 'E',
    24: 'C',
    25: 'B',
    26: 'A',
    27: 'C',
    28: 'B',
    29: 'A',
    30: '1970',
    31: 'famous',
    32: 'children',
    33: 'breathe',
    34: 'float',
    35: 'confident',
  };

  const userAnswers: Record<string, string> = {};
  for (let n = 1; n <= 35; n++) {
    userAnswers[getListeningQuestionKey(exam.id, n)] = verifiedKey[n];
  }

  const evalExact = evaluateListeningSession(exam, userAnswers, 1980);
  assert.equal(evalExact.section, 'listening');
  assert.equal(evalExact.correctCount, 35);
  assert.equal(evalExact.totalQuestions, 35);
  assert.equal(evalExact.percentage, 100);
  assert.equal(evalExact.scaledScore, 75);
  assert.equal(evalExact.cefrLevel, 'C1');

  // Check US spelling variant for Q14
  userAnswers[getListeningQuestionKey(exam.id, 14)] = 'neighbor';
  const evalVariant = evaluateListeningSession(exam, userAnswers, 1980);
  assert.equal(evalVariant.correctCount, 35);

  // Check single-part grading for Part 4 (5 map questions Q19-23)
  const part4Eval = evaluateListeningSession(exam, userAnswers, 260, 4);
  assert.equal(part4Eval.totalQuestions, 5);
  assert.equal(part4Eval.correctCount, 5);
  assert.equal(part4Eval.mode, 'part_random');
});

test('Part 4 University Entrance Examinations (Q21-29) grades official key B, A, C, D, TRUE, FALSE, TRUE, NO INFORMATION, TRUE to 9/9 C1', () => {
  const uniTest = READING_PART_TESTS.find(
    (t) => t.id === 'p4-set5-university-entrance-examinations'
  );
  assert.ok(
    uniTest,
    'Expected p4-set5-university-entrance-examinations to exist'
  );
  assert.equal(uniTest.partNumber, 4);
  assert.equal(uniTest.passageParagraphs.length, 5);
  assert.equal(uniTest.questions.length, 9);
  assert.deepEqual(
    uniTest.questions.map((q) => q.canonicalNumber),
    [21, 22, 23, 24, 25, 26, 27, 28, 29]
  );

  // Test option labels (A/B/C/D) as selected in CDITestEnvironment
  const uiAnswers: Record<string, string> = {
    [getQuestionKey(uniTest.id, 1)]: 'B',
    [getQuestionKey(uniTest.id, 2)]: 'A',
    [getQuestionKey(uniTest.id, 3)]: 'C',
    [getQuestionKey(uniTest.id, 4)]: 'D',
    [getQuestionKey(uniTest.id, 5)]: 'A', // TRUE
    [getQuestionKey(uniTest.id, 6)]: 'B', // FALSE
    [getQuestionKey(uniTest.id, 7)]: 'A', // TRUE
    [getQuestionKey(uniTest.id, 8)]: 'C', // NO INFORMATION
    [getQuestionKey(uniTest.id, 9)]: 'A', // TRUE
  };

  const result = evaluateTestSession([uniTest], uiAnswers, 420, 'part_random');
  assert.equal(result.correctCount, 9);
  assert.equal(result.totalQuestions, 9);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 5 Vertical Farming (Q30-35) grades layers, land, fresher, limitations, A, D to 6/6 C1', () => {
  const vfTest = READING_PART_TESTS.find(
    (t) => t.id === 'p5-set2-vertical-farming'
  );
  assert.ok(vfTest, 'Expected p5-set2-vertical-farming to exist');
  assert.equal(vfTest.partNumber, 5);
  assert.equal(vfTest.passageParagraphs.length, 5);
  assert.equal(vfTest.questions.length, 6);
  assert.deepEqual(
    vfTest.questions.map((q) => q.canonicalNumber),
    [30, 31, 32, 33, 34, 35]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(vfTest.id, 1)]: 'layers',
    [getQuestionKey(vfTest.id, 2)]: 'land',
    [getQuestionKey(vfTest.id, 3)]: 'fresher',
    [getQuestionKey(vfTest.id, 4)]: 'limitations',
    [getQuestionKey(vfTest.id, 5)]: 'A',
    [getQuestionKey(vfTest.id, 6)]: 'D',
  };

  const result = evaluateTestSession([vfTest], answers, 360, 'part_random');
  assert.equal(result.correctCount, 6);
  assert.equal(result.totalQuestions, 6);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 4 The Power of Positive Feedback (Q21-29) grades B, C, D, B, FALSE, TRUE, TRUE, TRUE, FALSE to 9/9 C1', () => {
  const feedbackTest = READING_PART_TESTS.find(
    (t) => t.id === 'p4-set6-the-power-of-positive-feedback'
  );
  assert.ok(
    feedbackTest,
    'Expected p4-set6-the-power-of-positive-feedback to exist'
  );
  assert.equal(feedbackTest.partNumber, 4);
  assert.equal(feedbackTest.passageParagraphs.length, 6);
  assert.equal(feedbackTest.questions.length, 9);
  assert.deepEqual(
    feedbackTest.questions.map((q) => q.canonicalNumber),
    [21, 22, 23, 24, 25, 26, 27, 28, 29]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(feedbackTest.id, 1)]: 'B',
    [getQuestionKey(feedbackTest.id, 2)]: 'C',
    [getQuestionKey(feedbackTest.id, 3)]: 'D',
    [getQuestionKey(feedbackTest.id, 4)]: 'B',
    [getQuestionKey(feedbackTest.id, 5)]: 'B', // False
    [getQuestionKey(feedbackTest.id, 6)]: 'A', // True
    [getQuestionKey(feedbackTest.id, 7)]: 'A', // True
    [getQuestionKey(feedbackTest.id, 8)]: 'A', // True
    [getQuestionKey(feedbackTest.id, 9)]: 'B', // False
  };

  const result = evaluateTestSession([feedbackTest], answers, 420, 'part_random');
  assert.equal(result.correctCount, 9);
  assert.equal(result.totalQuestions, 9);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 3 The Story of Chocolate (Q15-20) grades F, G, A, C, D, E to 6/6 C1', () => {
  const chocolateTest = READING_PART_TESTS.find(
    (t) => t.id === 'p3-set4-story-of-chocolate'
  );
  assert.ok(chocolateTest, 'Expected p3-set4-story-of-chocolate to exist');
  assert.equal(chocolateTest.partNumber, 3);
  assert.equal(chocolateTest.passageParagraphs.length, 6);
  assert.equal(chocolateTest.headingsList?.length, 8);
  assert.equal(chocolateTest.questions.length, 6);
  assert.deepEqual(
    chocolateTest.questions.map((q) => q.canonicalNumber),
    [15, 16, 17, 18, 19, 20]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(chocolateTest.id, 1)]: 'F',
    [getQuestionKey(chocolateTest.id, 2)]: 'G',
    [getQuestionKey(chocolateTest.id, 3)]: 'A',
    [getQuestionKey(chocolateTest.id, 4)]: 'C',
    [getQuestionKey(chocolateTest.id, 5)]: 'D',
    [getQuestionKey(chocolateTest.id, 6)]: 'E',
  };

  const result = evaluateTestSession([chocolateTest], answers, 360, 'part_random');
  assert.equal(result.correctCount, 6);
  assert.equal(result.totalQuestions, 6);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 4 The Discovery of X-Rays (Q21-29) grades B, C, C, B, FALSE, FALSE, TRUE, FALSE, TRUE to 9/9 C1', () => {
  const xrayTest = READING_PART_TESTS.find(
    (t) => t.id === 'p4-set7-discovery-of-x-rays'
  );
  assert.ok(xrayTest, 'Expected p4-set7-discovery-of-x-rays to exist');
  assert.equal(xrayTest.partNumber, 4);
  assert.equal(xrayTest.passageParagraphs.length, 4);
  assert.equal(xrayTest.questions.length, 9);
  assert.deepEqual(
    xrayTest.questions.map((q) => q.canonicalNumber),
    [21, 22, 23, 24, 25, 26, 27, 28, 29]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(xrayTest.id, 1)]: 'B',
    [getQuestionKey(xrayTest.id, 2)]: 'C',
    [getQuestionKey(xrayTest.id, 3)]: 'C',
    [getQuestionKey(xrayTest.id, 4)]: 'B',
    [getQuestionKey(xrayTest.id, 5)]: 'B', // False
    [getQuestionKey(xrayTest.id, 6)]: 'B', // False
    [getQuestionKey(xrayTest.id, 7)]: 'A', // True
    [getQuestionKey(xrayTest.id, 8)]: 'B', // False
    [getQuestionKey(xrayTest.id, 9)]: 'A', // True
  };

  const result = evaluateTestSession([xrayTest], answers, 420, 'part_random');
  assert.equal(result.correctCount, 9);
  assert.equal(result.totalQuestions, 9);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});

test('Part 4 Modern Buildings and Architecture in Uzbekistan (Q21-29) grades B, C, C, B, FALSE, TRUE, NO INFORMATION, TRUE, TRUE to 9/9 C1', () => {
  const modernBuildingsTest = READING_PART_TESTS.find(
    (t) => t.id === 'p4-set8-modern-buildings-uzbekistan'
  );
  assert.ok(modernBuildingsTest, 'Expected p4-set8-modern-buildings-uzbekistan to exist');
  assert.equal(modernBuildingsTest.partNumber, 4);
  assert.equal(modernBuildingsTest.passageParagraphs.length, 7);
  assert.equal(modernBuildingsTest.questions.length, 9);
  assert.deepEqual(
    modernBuildingsTest.questions.map((q) => q.canonicalNumber),
    [21, 22, 23, 24, 25, 26, 27, 28, 29]
  );

  const answers: Record<string, string> = {
    [getQuestionKey(modernBuildingsTest.id, 1)]: 'B',
    [getQuestionKey(modernBuildingsTest.id, 2)]: 'C',
    [getQuestionKey(modernBuildingsTest.id, 3)]: 'C',
    [getQuestionKey(modernBuildingsTest.id, 4)]: 'B',
    [getQuestionKey(modernBuildingsTest.id, 5)]: 'B', // False
    [getQuestionKey(modernBuildingsTest.id, 6)]: 'A', // True
    [getQuestionKey(modernBuildingsTest.id, 7)]: 'C', // No Information
    [getQuestionKey(modernBuildingsTest.id, 8)]: 'A', // True
    [getQuestionKey(modernBuildingsTest.id, 9)]: 'A', // True
  };

  const result = evaluateTestSession([modernBuildingsTest], answers, 420, 'part_random');
  assert.equal(result.correctCount, 9);
  assert.equal(result.totalQuestions, 9);
  assert.equal(result.percentage, 100);
  assert.equal(result.scaledScore, 75);
  assert.equal(result.cefrLevel, 'C1');
});





