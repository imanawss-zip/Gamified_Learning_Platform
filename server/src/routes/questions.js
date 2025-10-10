import { Router } from 'express';
import Question from '../models/Question.js';

const router = Router();

// GET /api/questions/:chapterId -> 10 random (with optional difficulty)
router.get('/:chapterId', async (req, res) => {
  const chapterId = Number(req.params.chapterId);
  if (!chapterId || chapterId < 1 || chapterId > 14) return res.status(400).json({ error: 'Invalid chapterId' });
  const { count = 10, difficulty } = req.query;
  const q = { chapterId };
  if (difficulty) q.difficulty = difficulty;
  try {
    const pipeline = [ { $match: q }, { $sample: { size: Math.min(Number(count) || 10, 50) } } ];
    const docs = await Question.aggregate(pipeline);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// GET /api/questions/random?count=20&difficulty=medium
router.get('/', async (req, res) => {
  const { page = 1, limit = 20, difficulty, chapterId } = req.query;
  const q = {};
  if (difficulty) q.difficulty = difficulty;
  if (chapterId) q.chapterId = Number(chapterId);
  try {
    const skip = (Number(page) - 1) * Number(limit);
    const docs = await Question.find(q).skip(skip).limit(Number(limit)).lean();
    const total = await Question.countDocuments(q);
    res.json({ data: docs, page: Number(page), limit: Number(limit), total });
  } catch (err) {
    res.status(500).json({ error: 'Failed to list questions' });
  }
});

// GET /api/questions/randomOnly?count=20
router.get('/randomOnly/all', async (req, res) => {
  const { count = 20, difficulty } = req.query;
  const q = {};
  if (difficulty) q.difficulty = difficulty;
  try {
    const docs = await Question.aggregate([
      { $match: q },
      { $sample: { size: Math.min(Number(count) || 20, 200) } },
    ]);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch random questions' });
  }
});

// Admin POST /api/questions -> API key based
router.post('/', async (req, res) => {
  const apiKey = req.header('x-api-key');
  if (!apiKey || apiKey !== (process.env.ADMIN_API_KEY || 'changeme')) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const q = await Question.create(req.body);
    res.status(201).json(q);
  } catch (err) {
    res.status(400).json({ error: 'Invalid question', details: err.message });
  }
});

export default router;
