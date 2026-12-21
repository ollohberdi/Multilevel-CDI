import { StandaloneListeningPart1Exercise } from '../types/listening';
import { LISTENING_PART_1_EXERCISES_A } from './listeningPart1ExercisesA';
import { LISTENING_PART_1_EXERCISES_B } from './listeningPart1ExercisesB';

export const LISTENING_PART_1_DRAFTS_STORAGE_KEY =
  'multilevel_listening_part1_drafts_v1';

export type Part1RangeFilter = 'all' | '1-25' | '26-50';
export type Part1DraftMap = Record<string, Record<number, 'A' | 'B' | 'C'>>;

export const LISTENING_PART_1_EXERCISES: StandaloneListeningPart1Exercise[] = [
  ...LISTENING_PART_1_EXERCISES_A,
  ...LISTENING_PART_1_EXERCISES_B,
];

export function hasExerciseAudio(
  exercise: StandaloneListeningPart1Exercise
): boolean {
  return Boolean(exercise.audioUrl && exercise.audioUrl.trim().length > 0);
}

export function hasExerciseAnswerKey(
  exercise: StandaloneListeningPart1Exercise
): boolean {
  return (
    exercise.questions.length > 0 &&
    exercise.questions.every((q) => q.acceptedAnswer !== undefined)
  );
}

export function countExerciseDraftAnswers(
  drafts: Part1DraftMap,
  exerciseId: string
): number {
  const entry = drafts[exerciseId];
  if (!entry) return 0;
  return Object.values(entry).filter(
    (v) => v === 'A' || v === 'B' || v === 'C'
  ).length;
}

export interface Part1QuestionScore {
  questionId: number;
  selected?: 'A' | 'B' | 'C';
  correctAnswer?: 'A' | 'B' | 'C';
  isCorrect: boolean;
  isUnanswered: boolean;
}

export interface Part1ExerciseScore {
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalQuestions: number;
  percentage: number;
  results: Part1QuestionScore[];
}

export function scorePart1Exercise(
  exercise: StandaloneListeningPart1Exercise,
  selectedAnswers: Record<number, 'A' | 'B' | 'C'>
): Part1ExerciseScore {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const results: Part1QuestionScore[] = exercise.questions.map((q) => {
    const selected = selectedAnswers[q.id];
    const correctAnswer = q.acceptedAnswer;
    const isUnanswered = selected !== 'A' && selected !== 'B' && selected !== 'C';
    const isCorrect =
      !isUnanswered && correctAnswer !== undefined && selected === correctAnswer;

    if (isUnanswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    return {
      questionId: q.id,
      selected: isUnanswered ? undefined : selected,
      correctAnswer,
      isCorrect,
      isUnanswered,
    };
  });

  const totalQuestions = exercise.questions.length;
  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    correctCount,
    incorrectCount,
    unansweredCount,
    totalQuestions,
    percentage,
    results,
  };
}

export function formatPart1Duration(seconds?: number): string {
  if (!seconds || seconds <= 0) return '';
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function filterPart1Exercises(
  exercises: StandaloneListeningPart1Exercise[],
  range: Part1RangeFilter,
  query: string
): StandaloneListeningPart1Exercise[] {
  const trimmed = query.trim().toLowerCase();
  return exercises.filter((ex) => {
    if (range === '1-25' && ex.exerciseNumber > 25) return false;
    if (range === '26-50' && ex.exerciseNumber < 26) return false;
    if (!trimmed) return true;
    return (
      String(ex.exerciseNumber) === trimmed ||
      ex.title.toLowerCase().includes(trimmed) ||
      ex.id.toLowerCase().includes(trimmed)
    );
  });
}

export function loadPart1Drafts(): Part1DraftMap {
  try {
    const raw = window.localStorage.getItem(LISTENING_PART_1_DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function savePart1Drafts(drafts: Part1DraftMap): void {
  try {
    window.localStorage.setItem(
      LISTENING_PART_1_DRAFTS_STORAGE_KEY,
      JSON.stringify(drafts)
    );
  } catch {
    // Ignore storage quota / restricted context errors
  }
}
