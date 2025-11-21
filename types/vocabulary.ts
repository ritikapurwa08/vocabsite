export interface WordData {
  spelling: string;
  hindiMeaning: string;
  websterMeaning: string;
  level: number;
  examples: Example[];
  description: string;
  mnemonic?: string;
  rememberingPhrase?: string;
  additionalNotes?: string;
}

export interface Example {
  meaningUsed: string;
  sentence: string;
}

export interface TestResult {
  level: number;
  score: number;
  totalQuestions: number;
  correctAnswers: string[];
  incorrectAnswers: string[];
  completedAt: number;
}

export interface LevelProgress {
  level1: number;
  level2: number;
  level3: number;
  level4: number;
  level5: number;
}
