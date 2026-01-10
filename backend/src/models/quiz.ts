import { Schema, model } from 'mongoose';

export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

const QuestionSchema = new Schema({
  type: { type: String, enum: ['BOOLEAN', 'INPUT', 'CHECKBOX'], required: true },
  text: { type: String, required: true },
  options: [{ type: String }],
  answer: Schema.Types.Mixed,
});

const QuizSchema = new Schema({
  title: { type: String, required: true },
  questions: [QuestionSchema],
  createdAt: { type: Date, default: Date.now },
});

export const Quiz = model('Quiz', QuizSchema);
