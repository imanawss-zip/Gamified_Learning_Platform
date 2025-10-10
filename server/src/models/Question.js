import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  chapterId: { type: Number, required: true, min: 1, max: 14, index: true },
  chapterName: { type: String, required: true, trim: true },
  type: { type: String, enum: ['mcq','fib','short-answer'], required: true },
  question: { type: String, required: true, trim: true },
  options: { type: [String], default: [] },
  answer: { type: String, required: true, trim: true },
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'easy', index: true },
  explanation: { type: String, default: '' },
}, { timestamps: true });

QuestionSchema.index({ chapterId: 1, difficulty: 1 });
QuestionSchema.index({ question: 'text' });

export default mongoose.model('Question', QuestionSchema);
