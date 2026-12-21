export type WritingTaskId = '1.1' | '1.2' | '2';
export type WritingPracticeMode = '1.1' | '1.2' | '2' | 'full';
export type WritingLanguage = 'en' | 'uz';
export type WritingErrorType =
  | 'grammar'
  | 'vocabulary'
  | 'spelling'
  | 'punctuation'
  | 'register';
export type WritingConfidence = 'high' | 'medium' | 'low';

export interface WritingLetterTaskPrompt {
  text: string;
  points: string[];
  words: string;
}

export interface WritingPart1Question {
  id: string;
  topic: string;
  intro: string | null;
  message: string[];
  t11: WritingLetterTaskPrompt;
  t12: WritingLetterTaskPrompt;
}

export interface WritingTask2Question {
  id: string;
  section: string;
  frame: string;
  question: string;
  instruction: string;
  words: string;
}

export interface WritingQuestionBank {
  task1: WritingPart1Question[];
  task2: WritingTask2Question[];
}

export interface WritingCriteriaFeedback {
  task: string;
  register: string;
  grammar: string;
  vocabulary: string;
  organisation: string;
}

export interface WritingRawErrorItem {
  original: string;
  correction: string;
  type: string;
  note?: string;
}

export interface WritingErrorItem {
  original: string;
  correction: string;
  type: WritingErrorType;
  note: string;
  start: number;
  end: number;
}

export interface WritingTaskResult {
  task: WritingTaskId;
  band: number;
  max_band: number;
  level: string;
  comment: string;
  criteria: WritingCriteriaFeedback;
  errors: WritingErrorItem[];
  tips: string[];
  confidence: WritingConfidence;
  word_count: number;
  target: string;
  answer: string;
}

export interface WritingAttemptResult {
  id: number;
  mode: WritingPracticeMode;
  lang: WritingLanguage;
  part1_id: string | null;
  task2_id: string | null;
  tasks: WritingTaskResult[];
  total?: number;
  max_total?: number;
  standard_score?: number;
  overall_level?: string;
}

export interface WritingHistoryEntry {
  id: number;
  created: string;
  result: WritingAttemptResult;
}

export interface WritingGradeApiRequest {
  task: WritingTaskId;
  promptText: string;
  answer: string;
  wordCount: number;
  lang: WritingLanguage;
}

export interface WritingGradeApiRawResponse {
  band: number;
  comment: string;
  criteria: WritingCriteriaFeedback;
  errors: WritingRawErrorItem[];
  tips: string[];
  confidence: WritingConfidence;
}
