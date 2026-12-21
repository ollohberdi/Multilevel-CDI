import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LISTENING_PART_1_EXERCISES,
  filterPart1Exercises,
  countExerciseDraftAnswers,
  hasExerciseAudio,
  hasExerciseAnswerKey,
  scorePart1Exercise,
  formatPart1Duration,
} from '../data/listeningPart1Exercises';
import { FULL_LISTENING_MOCK_EXAMS } from '../data/listeningTests';

test('LISTENING_PART_1_EXERCISES contains all 50 sequential exercises with valid A/B/C options and exact question counts', () => {
  assert.equal(LISTENING_PART_1_EXERCISES.length, 50);

  const mockIds = new Set(FULL_LISTENING_MOCK_EXAMS.map((m) => m.id));
  const seenIds = new Set<string>();
  let totalQuestions = 0;

  LISTENING_PART_1_EXERCISES.forEach((ex, idx) => {
    assert.equal(ex.exerciseNumber, idx + 1);
    assert.equal(ex.title, `Exercise ${idx + 1}`);
    assert.ok(!seenIds.has(ex.id), `Duplicate ID: ${ex.id}`);
    assert.ok(!mockIds.has(ex.id), `ID collides with full mock: ${ex.id}`);
    seenIds.add(ex.id);

    if (ex.exerciseNumber <= 5) {
      assert.equal(hasExerciseAudio(ex), true, `${ex.id} should have audio`);
      assert.equal(
        hasExerciseAnswerKey(ex),
        true,
        `${ex.id} should have answer key`
      );
      assert.ok(
        ex.audioUrl?.startsWith('/assets/aistudio/') &&
          ex.audioUrl.endsWith('.mp3'),
        `Invalid audioUrl in ${ex.id}`
      );
      assert.ok(
        (ex.audioDurationSeconds ?? 0) > 0,
        `Missing audioDurationSeconds in ${ex.id}`
      );
      ex.questions.forEach((q) => {
        assert.ok(
          q.acceptedAnswer === 'A' ||
            q.acceptedAnswer === 'B' ||
            q.acceptedAnswer === 'C',
          `Invalid acceptedAnswer in ${ex.id} Q${q.id}`
        );
        assert.ok(
          q.audioProof && q.audioProof.trim().length > 0,
          `Missing audioProof script in ${ex.id} Q${q.id}`
        );
      });
    } else {
      assert.equal(hasExerciseAudio(ex), false, `${ex.id} should be audio pending`);
      assert.equal(
        hasExerciseAnswerKey(ex),
        false,
        `${ex.id} should not have answer key yet`
      );
    }

    assert.ok(ex.questions.length >= 5 && ex.questions.length <= 10);

    ex.questions.forEach((q, qIdx) => {
      assert.equal(q.id, qIdx + 1);
      assert.equal(q.options.length, 3);
      assert.deepEqual(
        q.options.map((o) => o.label),
        ['A', 'B', 'C']
      );
      q.options.forEach((opt) => {
        assert.ok(
          opt.text.trim().length > 0,
          `Empty option in ${ex.id} Q${q.id} ${opt.label}`
        );
      });
    });

    totalQuestions += ex.questions.length;
  });

  // Exercises 1-36 (8 each = 288) + 37-42 (7 each = 42) + 43 (6) + 44 (5) + 45 (10) + 46-47 (7 each = 14) + 48 (6) + 49 (5) + 50 (8) = 384
  assert.equal(totalQuestions, 384);
  assert.equal(LISTENING_PART_1_EXERCISES[44].questions.length, 10); // Exercise 45
  assert.equal(LISTENING_PART_1_EXERCISES[43].questions.length, 5); // Exercise 44
  assert.equal(LISTENING_PART_1_EXERCISES[48].questions.length, 5); // Exercise 49
  assert.equal(LISTENING_PART_1_EXERCISES[49].questions.length, 8); // Exercise 50
});

test('scorePart1Exercise grades Exercises 1-5 accurately and handles partial submissions', () => {
  for (let i = 0; i < 5; i += 1) {
    const ex = LISTENING_PART_1_EXERCISES[i];
    const perfectAnswers: Record<number, 'A' | 'B' | 'C'> = {};
    ex.questions.forEach((q) => {
      perfectAnswers[q.id] = q.acceptedAnswer!;
    });

    const perfectScore = scorePart1Exercise(ex, perfectAnswers);
    assert.equal(perfectScore.correctCount, 8);
    assert.equal(perfectScore.incorrectCount, 0);
    assert.equal(perfectScore.unansweredCount, 0);
    assert.equal(perfectScore.percentage, 100);
  }

  const ex1 = LISTENING_PART_1_EXERCISES[0];
  const partialScore = scorePart1Exercise(ex1, {
    1: 'A', // correct
    2: 'A', // wrong (correct is B)
    3: 'B', // correct
  });
  assert.equal(partialScore.correctCount, 2);
  assert.equal(partialScore.incorrectCount, 1);
  assert.equal(partialScore.unansweredCount, 5);
  assert.equal(partialScore.percentage, 25);
  assert.equal(partialScore.results[0].isCorrect, true);
  assert.equal(partialScore.results[1].isCorrect, false);
  assert.equal(partialScore.results[1].isUnanswered, false);
  assert.equal(partialScore.results[3].isUnanswered, true);

  assert.equal(formatPart1Duration(156), '2:36');
  assert.equal(formatPart1Duration(150), '2:30');
  assert.equal(formatPart1Duration(undefined), '');
});

test('filterPart1Exercises and countExerciseDraftAnswers work accurately', () => {
  assert.equal(
    filterPart1Exercises(LISTENING_PART_1_EXERCISES, 'all', '').length,
    50
  );
  assert.equal(
    filterPart1Exercises(LISTENING_PART_1_EXERCISES, '1-25', '').length,
    25
  );
  assert.equal(
    filterPart1Exercises(LISTENING_PART_1_EXERCISES, '26-50', '').length,
    25
  );
  assert.equal(
    filterPart1Exercises(LISTENING_PART_1_EXERCISES, 'all', '45').map(
      (e) => e.exerciseNumber
    )[0],
    45
  );
  assert.equal(
    filterPart1Exercises(LISTENING_PART_1_EXERCISES, '1-25', '50').length,
    0
  );

  const drafts = {
    'lp1-ex-01': { 1: 'A' as const, 3: 'C' as const },
    'lp1-ex-02': {},
  };
  assert.equal(countExerciseDraftAnswers(drafts, 'lp1-ex-01'), 2);
  assert.equal(countExerciseDraftAnswers(drafts, 'lp1-ex-02'), 0);
  assert.equal(countExerciseDraftAnswers(drafts, 'lp1-ex-99'), 0);
});
