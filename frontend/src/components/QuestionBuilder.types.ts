export type QuestionType = "BOOLEAN" | "INPUT" | "CHECKBOX";

export interface Question {
  type: QuestionType;
  text: string;
  options?: string[];
  answer?: string | boolean;
}

export interface QuizFormValues {
  title: string;
  questions: Question[];
}
