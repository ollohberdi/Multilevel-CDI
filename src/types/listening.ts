import { QuestionOption } from './exam';

export type ListeningPartNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type ListeningQuestionType =
  | 'multiple_choice_reply'
  | 'note_completion'
  | 'speaker_matching'
  | 'map_labelling'
  | 'extract_mcq';

export interface ListeningQuestion {
  id: number; // 1-based index within the part
  canonicalNumber: number; // Official question number 1..35
  partNumber: ListeningPartNumber;
  type: ListeningQuestionType;
  prompt: string;
  options?: QuestionOption[];
  acceptedAnswers: string[];
  audioProof: string;
  explanation: string;
  extractId?: string;
}

export interface ListeningSpeakerOption {
  letter: string;
  text: string;
}

export interface ListeningNoteBox {
  title: string;
  paragraphs: string[]; // Uses {{canonicalNumber}} placeholders
  footerNote?: string;
}

export interface ListeningMapLocation {
  letter: string;
  floor?: 'First floor' | 'Second floor';
  hintLabel?: string;
}

export interface ListeningExtractInfo {
  id: string;
  label: string;
  context: string;
}

export interface ListeningPart {
  id: string;
  partNumber: ListeningPartNumber;
  title: string;
  questionRangeLabel: string;
  instructions: string;
  exampleNote?: string;
  audioStartSeconds: number;
  audioEndSeconds?: number;
  noteBox?: ListeningNoteBox;
  speakerOptions?: ListeningSpeakerOption[];
  mapConfig?: {
    title: string;
    subtitle: string;
    letters: string[];
    imageUrl?: string;
    imageAlt?: string;
    locations: ListeningMapLocation[];
  };
  extracts?: ListeningExtractInfo[];
  questions: ListeningQuestion[];
}

export interface ListeningMockExam {
  id: string;
  title: string;
  subtitle: string;
  sourceTag: string;
  cefrTarget: string;
  durationMinutes: number;
  totalQuestions: number;
  audioUrl: string;
  audioDurationSeconds: number;
  partsSummary: string;
  parts: ListeningPart[];
}

export interface StandaloneListeningPart1Question {
  id: number; // 1-based printed question number within the exercise
  options: [QuestionOption, QuestionOption, QuestionOption]; // A, B, C
  acceptedAnswer?: 'A' | 'B' | 'C';
  audioProof?: string;
  explanation?: string;
}

export interface StandaloneListeningPart1Exercise {
  id: string; // e.g. 'lp1-ex-01'
  exerciseNumber: number; // 1..50
  title: string; // e.g. 'Exercise 1'
  instructions: string;
  sourceTag: string;
  audioUrl?: string; // One separate audio file per exercise (added later)
  audioDurationSeconds?: number;
  questions: StandaloneListeningPart1Question[];
}
