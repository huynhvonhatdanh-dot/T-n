export type ExamMode = 'full' | 'kttx15' | 'bai5' | 'bai6';
export type TimerType = 'countdown' | 'countup';
export type ReviewFilter = 'all' | 'wrong';

export interface MCQQuestion {
  uid: string;
  section: 'bai5' | 'bai6';
  origNum: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ActiveMCQQuestion extends MCQQuestion {
  displayNum: number;
}

export interface TFStatement {
  key: 'a' | 'b' | 'c' | 'd';
  text: string;
  answer: boolean;
  explanation: string;
}

export interface TFQuestion {
  uid: string;
  section: 'tulieu';
  origNum: number;
  title: string;
  passage: string;
  source: string;
  statements: TFStatement[];
}

export interface ActiveTFQuestion extends TFQuestion {
  displayNum: number;
}

export interface ExamConfig {
  studentName: string;
  studentClass: string;
  mode: ExamMode;
  modeLabel: string;
  instantFeedback: boolean;
  shuffle: boolean;
  timerType: TimerType;
  durationSec: number;
  isRetryWrong?: boolean;
}

export interface ExamResult {
  finalScore: number;
  totalMCQScore: number;
  totalTFScore: number;
  correctMCQCount: number;
  totalMCQCount: number;
  totalTFCorrectStatements: number;
  totalTFStatements: number;
  totalCorrectItems: number;
  totalWrongItems: number;
  elapsedSec: number;
  isAutoTimeout: boolean;
}

export interface AttemptRecord {
  id: string;
  timestamp: string;
  studentName: string;
  studentClass: string;
  modeLabel: string;
  score: number;
  correctItems: number;
  totalItems: number;
  elapsedSec: number;
}
