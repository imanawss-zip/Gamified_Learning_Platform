import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import chaptersRouter from './routes/chapters.js';
import questionsRouter from './routes/questions.js';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));
app.use('/api/chapters', chaptersRouter);
app.use('/api/questions', questionsRouter);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

export default app;
