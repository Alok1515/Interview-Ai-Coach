// Types used throughout the application

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export type InterviewType = "dsa" | "behavioral";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface InterviewState {
  type: InterviewType;
  isActive: boolean;
  strictMode: boolean;
  currentQuestion: number;
  totalQuestions: number;
  difficulty: Difficulty;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
