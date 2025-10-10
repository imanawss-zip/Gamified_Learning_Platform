# EduQuest Math 6 Backend

Node.js + Express + MongoDB backend to store and serve NCERT Class 6 Mathematics questions (14 chapters × 100 questions).

## Stack
- Node.js (ESM)
- Express
- MongoDB with Mongoose
- Helmet, CORS, morgan

## Setup
1. Copy env:
```bash
cp .env.sample .env
```
2. Edit `.env` if needed.
3. Install deps:
```bash
npm install
```
4. Seed DB (creates chapters and 100 questions per chapter):
```bash
npm run seed
```
5. Run dev:
```bash
npm run dev
```

Server starts on http://localhost:4000 by default.

## Data Model
Question:
- chapterId (1–14)
- chapterName
- type: mcq | fib | short-answer
- question
- options[] (MCQ only)
- answer
- difficulty: easy | medium | hard
- explanation

Chapter:
- chapterId (1–14)
- chapterName

## Endpoints
- GET /api/health
- GET /api/chapters
- GET /api/questions/:chapterId?count=10&difficulty=medium
- GET /api/questions?page=1&limit=20&difficulty=hard&chapterId=3
- GET /api/questions/randomOnly/all?count=20&difficulty=easy
- POST /api/questions (admin)
  - Header: x-api-key: ADMIN_API_KEY

## Notes
- Seed script contains programmatically generated, NCERT-style practice items. Replace or augment with curated real questions as desired.
- Indexes support chapter and difficulty filters and text search on question field.
