import 'dotenv/config';
import app from './app.js';
import { connectMongo } from './utils/mongo.js';

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectMongo();
    app.listen(PORT, () => console.log(`EduQuest Math6 API listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
