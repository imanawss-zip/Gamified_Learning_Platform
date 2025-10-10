import { Router } from 'express';
import Chapter from '../models/Chapter.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const chapters = await Chapter.find().sort({ chapterId: 1 }).lean();
    res.json(chapters);
  } catch (err) {
    res.status(500).json({ error: 'Failed to list chapters' });
  }
});

export default router;
