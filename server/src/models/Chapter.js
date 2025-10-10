import mongoose from 'mongoose';

const ChapterSchema = new mongoose.Schema({
  chapterId: { type: Number, required: true, min: 1, max: 14, unique: true, index: true },
  chapterName: { type: String, required: true, trim: true },
}, { timestamps: true });

export default mongoose.model('Chapter', ChapterSchema);
