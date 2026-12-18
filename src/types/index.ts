export type TestDuration = 60 | 180 | 300 | 600;

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type PassageCategory =
  | "general"
  | "english"
  | "paragraph"
  | "numbers"
  | "practice"
  | "lesson";

export interface TypingPassage {
  id: string;
  text: string;
  category: PassageCategory;
  difficulty?: Difficulty;
  label?: string;
}

export interface TypingStats {
  grossWpm: number;
  netWpm: number;
  accuracy: number;
  totalChars: number;
  correctChars: number;
  incorrectChars: number;
  totalErrors: number;
  elapsedSeconds: number;
  durationSeconds: number;
}

export interface TypingResult extends TypingStats {
  id: string;
  date: string;
  mode: string;
  passageLabel: string;
}

export interface TestSettings {
  duration: TestDuration;
  punctuation: boolean;
  numbers: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  level: Difficulty;
  description: string;
  text: string;
  focus: string;
}

export interface UserStats {
  totalTests: number;
  averageWpm: number;
  bestWpm: number;
  averageAccuracy: number;
  practiceTimeSeconds: number;
  history: TypingResult[];
  lessonsCompleted: string[];
}
