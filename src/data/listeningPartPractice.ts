import { ListeningMockExam } from '../types/listening';

/**
 * Standalone practice tests for the "Practice by Part" section of the Listening page.
 *
 * These are deliberately SEPARATE from FULL_LISTENING_MOCK_EXAMS so that students cannot
 * practise the full-mock questions from the part cards.
 *
 * To add a test: append a ListeningMockExam (same shape as the full mocks in
 * listeningTests.ts). Each part in `parts` becomes a card under its part number
 * (partNumber 1-6). One exam may contain one part or several.
 * Use a unique `id` (e.g. 'listening-part1-set-1').
 */
export const LISTENING_PART_PRACTICE_EXAMS: ListeningMockExam[] = [];
