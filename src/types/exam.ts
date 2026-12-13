export type ExamSectionId = 'reading' | 'listening' | 'writing' | 'speaking';

export type ReadingPartNumber = 1 | 2 | 3 | 4 | 5;

export type CDITheme = 'standard' | 'c1' | 'c2';

export type CDIFontSize = 'small' | 'normal' | 'large';

export type QuestionType =
  | 'cloze_gap'
  | 'matching_situations'
  | 'matching_headings'
  | 'multiple_choice'
  | 'true_false_ng'
  | 'summary_gap';

export interface QuestionOption {
  label: string;
  text: string;
}

export interface ReadingQuestion {
  id: number; // 1-based index within the part test
  canonicalNumber: number; // Official exam question number (e.g. 1-6, 7-14, 15-20, 21-29, 30-35)
  partNumber: ReadingPartNumber;
  type: QuestionType;
  prompt: string;
  options?: QuestionOption[];
  acceptedAnswers: string[];
  quote: string;
  explanation: string;
}

export interface PassageParagraph {
  id: string;
  label?: string;
  text: string;
}

export interface MatchingTextItem {
  letter: string;
  title?: string;
  text: string;
}

export interface HeadingItem {
  letter: string;
  text: string;
}

export interface SummaryBlock {
  title?: string;
  instruction: string;
  paragraphs: string[]; // Contains tokens like {{30}}, {{31}} corresponding to canonicalNumber
}

export interface ReadingPartTest {
  id: string;
  partNumber: ReadingPartNumber;
  title: string;
  subtitle: string;
  sourceTag: string;
  cefrTarget: string;
  recommendedMinutes: number;
  questionRangeLabel: string;
  instructions: string;
  passageTitle: string;
  passageSubtitle?: string;
  passageParagraphs: PassageParagraph[];
  matchingTexts?: MatchingTextItem[];
  headingsList?: HeadingItem[];
  summaryBlock?: SummaryBlock;
  questions: ReadingQuestion[];
}

export interface EvaluatedQuestionResult {
  questionKey: string;
  displayNumber: number;
  canonicalNumber: number;
  partNumber: number;
  prompt: string;
  userAnswer: string;
  correctAnswerDisplay: string;
  isCorrect: boolean;
  quote: string;
  explanation: string;
}

export interface PartScoreBreakdown {
  partNumber: number;
  partTitle: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface TestEvaluationSummary {
  id: string;
  section?: ExamSectionId;
  mode: 'part_random' | 'full_test';
  title: string;
  completedAt: string;
  elapsedSeconds: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  scaledScore: number; // 0 to 75 Multilevel standard scale
  cefrLevel: 'C1' | 'B2' | 'B1' | 'Below B1';
  ieltsEquivalent: string;
  partBreakdowns: PartScoreBreakdown[];
  questionResults: EvaluatedQuestionResult[];
}

export interface StudentCertificateResult {
  id: string;
  studentName: string;
  examDate: string;
  listeningScore: number;
  readingScore: number;
  writingScore: number;
  speakingScore: number;
  overallScore: number;
  cefrLevel: 'C1' | 'B2' | 'B1';
  ieltsEquivalent: string;
  certificateImageUrl?: string;
  teacherNote?: string;
  createdAt: string;
}

