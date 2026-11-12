export type SpeakingPartId = '1.1' | '1.2' | '2' | '3';

export interface SpeakingComparisonImage {
  label: string;
  caption: string;
  imageUrl: string;
}

export interface SpeakingArgumentTable {
  topicStatement: string;
  forTitle: string;
  forPoints: string[];
  againstTitle: string;
  againstPoints: string[];
}

export interface SpeakingPromptStep {
  id: string;
  stepNumber: number; // 1 to 8 across the full speaking test
  partId: SpeakingPartId;
  partTitle: string;
  questionLabel: string;
  promptText: string;
  /** Exact text read aloud by the examiner voice before prep/beep */
  spokenScript: string;
  prepSeconds: number;
  speakingSeconds: number;
  /** Bullet points for Part 2 cue card */
  bulletPoints?: string[];
  /** Side-by-side comparison photos for Part 1.2 or single cue card photo for Part 2 */
  images?: SpeakingComparisonImage[];
  /** For & Against table for Part 3 */
  argumentTable?: SpeakingArgumentTable;
  /** High-scoring CEFR B2/C1 strategy tip shown after or during review */
  tips?: string;
}

export interface SpeakingMockTest {
  id: string;
  testNumber: number;
  title: string;
  subtitle: string;
  cefrRange: string;
  estimatedMinutes: number;
  partsSummary: string;
  steps: SpeakingPromptStep[];
}

export interface RecordedStepResult {
  step: SpeakingPromptStep;
  /** Raw Float32 mono PCM (24kHz) of the spoken examiner question */
  questionPcm: Float32Array;
  /** Raw Float32 mono PCM (24kHz) of the user's recorded microphone response */
  answerPcm: Float32Array;
  /** Individual WAV URL for replaying just this question + answer */
  segmentAudioUrl: string;
  /** Duration of the user's recorded answer in seconds */
  answerDurationSeconds: number;
  /** Optional notes typed during Part 2 / Part 3 preparation */
  userNotes?: string;
}

export interface SpeakingPartFeedback {
  partId: string;
  partTitle: string;
  score: number; // 0 to 75
  whatYouSaid: string;
  mistakes: string[];
  correctedSample: string;
}

export interface SpeakingAIEvaluation {
  overallScaledScore: number; // 0 to 75 Multilevel scale
  cefrLevel: 'C1' | 'B2' | 'B1' | 'Below B1';
  ieltsEquivalent: string;
  fluencyScore: number; // 0 to 75
  lexicalScore: number; // 0 to 75
  grammarScore: number; // 0 to 75
  pronunciationScore: number; // 0 to 75
  transcriptSummary: string;
  overallFeedback: string;
  strengths: string[];
  improvements: string[];
  sampleC1Upgrade: string;
  partBreakdown?: SpeakingPartFeedback[];
}


