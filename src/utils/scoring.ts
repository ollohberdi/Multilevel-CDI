import {
  EvaluatedQuestionResult,
  PartScoreBreakdown,
  ReadingPartNumber,
  ReadingPartTest,
  ReadingQuestion,
  TestEvaluationSummary,
} from '../types/exam';
import {
  ListeningMockExam,
  ListeningPart,
  ListeningQuestion,
} from '../types/listening';

/**
 * Normalizes a student's answer for fair comparison:
 * trims whitespace, collapses multiple spaces, strips surrounding punctuation, and lowercases.
 */
export function normalizeAnswer(raw: string | undefined | null): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^[.,;:!?"'()-]+|[.,;:!?"'()-]+$/g, '')
    .toLowerCase();
}

/**
 * Checks whether a student's answer matches any of the accepted answers for a question.
 */
export function isAnswerCorrect(
  userAnswer: string | undefined | null,
  acceptedAnswers: string[]
): boolean {
  const normalizedUser = normalizeAnswer(userAnswer);
  if (!normalizedUser) return false;
  return acceptedAnswers.some(
    (accepted) => normalizeAnswer(accepted) === normalizedUser
  );
}

/**
 * Formats a human-readable display string for the canonical answer(s) of a question.
 */
export function formatCorrectAnswerDisplay(
  question: ReadingQuestion,
  partTest: ReadingPartTest
): string {
  const primary = question.acceptedAnswers[0] ?? '';

  if (question.type === 'matching_headings' && partTest.headingsList) {
    const heading = partTest.headingsList.find(
      (h) => h.letter.toUpperCase() === primary.toUpperCase()
    );
    if (heading) {
      return `${heading.letter}) ${heading.text}`;
    }
  }

  if (question.type === 'matching_situations' && partTest.matchingTexts) {
    const match = partTest.matchingTexts.find(
      (m) => m.letter.toUpperCase() === primary.toUpperCase()
    );
    if (match) {
      return `${match.letter}) ${match.title ?? match.text}`;
    }
  }

  if (
    (question.type === 'multiple_choice' || question.type === 'true_false_ng') &&
    question.options
  ) {
    const opt = question.options.find(
      (o) => o.label.toUpperCase() === primary.toUpperCase()
    );
    if (opt) {
      return `${opt.label}) ${opt.text}`;
    }
  }

  if (question.acceptedAnswers.length > 1) {
    return `${primary} (also accepted: ${question.acceptedAnswers.slice(1).join(', ')})`;
  }

  return primary;
}

/**
 * Computes Uzbekistan Multilevel Standard Score (0–75 scale), CEFR Level, and IELTS Band equivalent
 * from percentage accuracy.
 */
export function calculateMultilevelBand(
  correct: number,
  total: number
): {
  percentage: number;
  scaledScore: number;
  cefrLevel: 'C1' | 'B2' | 'B1' | 'Below B1';
  ieltsEquivalent: string;
} {
  if (total <= 0) {
    return {
      percentage: 0,
      scaledScore: 0,
      cefrLevel: 'Below B1',
      ieltsEquivalent: '4.0',
    };
  }

  const percentage = Math.round((correct / total) * 100);
  // Uzbekistan Multilevel standard scale runs up to 75 points:
  // 65–75 = C1, 51–64 = B2, 38–50 = B1, <38 = Below B1
  const scaledScore = Math.round((correct / total) * 75);

  if (scaledScore >= 65) {
    return {
      percentage,
      scaledScore,
      cefrLevel: 'C1',
      ieltsEquivalent: percentage >= 94 ? '7.5 – 8.0' : '7.0',
    };
  }

  if (scaledScore >= 51) {
    return {
      percentage,
      scaledScore,
      cefrLevel: 'B2',
      ieltsEquivalent: scaledScore >= 58 ? '6.5' : '6.0',
    };
  }

  if (scaledScore >= 38) {
    return {
      percentage,
      scaledScore,
      cefrLevel: 'B1',
      ieltsEquivalent: scaledScore >= 44 ? '5.5' : '5.0',
    };
  }

  return {
    percentage,
    scaledScore,
    cefrLevel: 'Below B1',
    ieltsEquivalent: '4.0 – 4.5',
  };
}

/**
 * Generates a unique answer dictionary key for a question inside a test session.
 */
export function getQuestionKey(partId: string, questionId: number): string {
  return `${partId}::q${questionId}`;
}

/**
 * Evaluates a completed single-part or full 5-part reading test session.
 */
export function evaluateTestSession(
  parts: ReadingPartTest[],
  userAnswers: Record<string, string>,
  elapsedSeconds: number,
  mode: 'part_random' | 'full_test',
  customTitle?: string
): TestEvaluationSummary {
  const questionResults: EvaluatedQuestionResult[] = [];
  const partBreakdowns: PartScoreBreakdown[] = [];

  let globalDisplayCounter = 1;
  let totalCorrect = 0;
  let totalQuestions = 0;

  for (const part of parts) {
    let partCorrect = 0;
    const partTotal = part.questions.length;

    for (const q of part.questions) {
      const qKey = getQuestionKey(part.id, q.id);
      const rawUserAnswer = userAnswers[qKey] ?? '';
      const correct = isAnswerCorrect(rawUserAnswer, q.acceptedAnswers);

      if (correct) {
        partCorrect++;
        totalCorrect++;
      }
      totalQuestions++;

      const displayNum =
        mode === 'full_test' ? q.canonicalNumber : globalDisplayCounter;
      globalDisplayCounter++;

      questionResults.push({
        questionKey: qKey,
        displayNumber: displayNum,
        canonicalNumber: q.canonicalNumber,
        partNumber: part.partNumber,
        prompt: q.prompt,
        userAnswer: rawUserAnswer.trim(),
        correctAnswerDisplay: formatCorrectAnswerDisplay(q, part),
        isCorrect: correct,
        quote: q.quote,
        explanation: q.explanation,
      });
    }

    partBreakdowns.push({
      partNumber: part.partNumber,
      partTitle: part.title,
      correct: partCorrect,
      total: partTotal,
      percentage: partTotal > 0 ? Math.round((partCorrect / partTotal) * 100) : 0,
    });
  }

  const band = calculateMultilevelBand(totalCorrect, totalQuestions);
  const title =
    customTitle ??
    (mode === 'full_test'
      ? 'Full Multilevel Reading Test (Parts 1–5)'
      : `Part ${parts[0]?.partNumber ?? 1}: ${parts[0]?.title ?? 'Practice'}`);

  return {
    id: `attempt-${Date.now()}`,
    mode,
    title,
    completedAt: new Date().toISOString(),
    elapsedSeconds,
    correctCount: totalCorrect,
    totalQuestions,
    percentage: band.percentage,
    scaledScore: band.scaledScore,
    cefrLevel: band.cefrLevel,
    ieltsEquivalent: band.ieltsEquivalent,
    partBreakdowns,
    questionResults,
  };
}

/**
 * Picks a random ReadingPartTest for a given partNumber (1–5).
 * If excludeId is provided and there are multiple sets for that part, avoids repeating the same test twice in a row.
 */
export function pickRandomPartTest(
  allTests: ReadingPartTest[],
  partNumber: ReadingPartNumber,
  excludeId?: string
): ReadingPartTest {
  const matching = allTests.filter((t) => t.partNumber === partNumber);
  if (matching.length === 0) {
    throw new Error(`No reading tests found for Part ${partNumber}`);
  }
  if (matching.length === 1) {
    return matching[0];
  }
  const filtered = excludeId
    ? matching.filter((t) => t.id !== excludeId)
    : matching;
  const pool = filtered.length > 0 ? filtered : matching;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx];
}

/**
 * Assembles a complete 5-part (35-question) Full Multilevel Reading Test.
 * - 'official_set_1': Uses the primary Set 1 uploaded tests across Parts 1, 2, 3, 4, and 5.
 * - 'random_full': Randomly picks one passage from each of Parts 1, 2, 3, 4, and 5.
 */
export function buildFullReadingTest(
  allTests: ReadingPartTest[],
  variant: 'official_set_1' | 'random_full'
): ReadingPartTest[] {
  const partNumbers: ReadingPartNumber[] = [1, 2, 3, 4, 5];

  if (variant === 'official_set_1') {
    return partNumbers.map((pNum) => {
      const firstForPart = allTests.find((t) => t.partNumber === pNum);
      if (!firstForPart) {
        throw new Error(`Missing Part ${pNum} test in bank`);
      }
      return firstForPart;
    });
  }

  return partNumbers.map((pNum) => pickRandomPartTest(allTests, pNum));
}

/**
 * Formats seconds as MM:SS tabular string.
 */
export function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getListeningQuestionKey(
  examId: string,
  canonicalNumber: number
): string {
  return `${examId}::lq${canonicalNumber}`;
}

export function formatListeningCorrectAnswerDisplay(
  question: ListeningQuestion,
  part: ListeningPart
): string {
  const primary = question.acceptedAnswers[0] ?? '';

  if (
    (question.type === 'multiple_choice_reply' ||
      question.type === 'extract_mcq') &&
    question.options
  ) {
    const opt = question.options.find(
      (o) => o.label.toUpperCase() === primary.toUpperCase()
    );
    if (opt) {
      return `${opt.label}) ${opt.text}`;
    }
  }

  if (question.type === 'speaker_matching' && part.speakerOptions) {
    const opt = part.speakerOptions.find(
      (o) => o.letter.toUpperCase() === primary.toUpperCase()
    );
    if (opt) {
      return `${opt.letter}) ${opt.text}`;
    }
  }

  if (question.acceptedAnswers.length > 1) {
    return `${primary} (also accepted: ${question.acceptedAnswers.slice(1, 3).join(', ')})`;
  }

  return primary;
}

/**
 * Evaluates a full or single-part Listening exam session against the official answer key.
 */
export function evaluateListeningSession(
  exam: ListeningMockExam,
  userAnswers: Record<string, string>,
  elapsedSeconds: number,
  focusPartNumber?: number
): TestEvaluationSummary {
  const activeParts = focusPartNumber
    ? exam.parts.filter((p) => p.partNumber === focusPartNumber)
    : exam.parts;

  const questionResults: EvaluatedQuestionResult[] = [];
  const partBreakdowns: PartScoreBreakdown[] = [];

  let totalCorrect = 0;
  let totalQuestions = 0;

  for (const part of activeParts) {
    let partCorrect = 0;
    const partTotal = part.questions.length;

    for (const q of part.questions) {
      const qKey = getListeningQuestionKey(exam.id, q.canonicalNumber);
      const rawUserAnswer = userAnswers[qKey] ?? '';
      const correct = isAnswerCorrect(rawUserAnswer, q.acceptedAnswers);

      if (correct) {
        partCorrect++;
        totalCorrect++;
      }
      totalQuestions++;

      questionResults.push({
        questionKey: qKey,
        displayNumber: q.canonicalNumber,
        canonicalNumber: q.canonicalNumber,
        partNumber: part.partNumber,
        prompt: q.prompt,
        userAnswer: rawUserAnswer.trim(),
        correctAnswerDisplay: formatListeningCorrectAnswerDisplay(q, part),
        isCorrect: correct,
        quote: q.audioProof,
        explanation: q.explanation,
      });
    }

    partBreakdowns.push({
      partNumber: part.partNumber,
      partTitle: part.title,
      correct: partCorrect,
      total: partTotal,
      percentage: partTotal > 0 ? Math.round((partCorrect / partTotal) * 100) : 0,
    });
  }

  const band = calculateMultilevelBand(totalCorrect, totalQuestions);
  const title = focusPartNumber
    ? `${exam.title} — Part ${focusPartNumber}`
    : `${exam.title} (Parts 1–6)`;

  return {
    id: `attempt-${Date.now()}`,
    section: 'listening',
    mode: focusPartNumber ? 'part_random' : 'full_test',
    title,
    completedAt: new Date().toISOString(),
    elapsedSeconds,
    correctCount: totalCorrect,
    totalQuestions,
    percentage: band.percentage,
    scaledScore: band.scaledScore,
    cefrLevel: band.cefrLevel,
    ieltsEquivalent: band.ieltsEquivalent,
    partBreakdowns,
    questionResults,
  };
}

