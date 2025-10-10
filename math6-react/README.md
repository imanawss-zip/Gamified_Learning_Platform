# EduQuest • Math 6 (React + Tailwind)

A modular NCERT Class 6 Mathematics learning module for EduQuest with:
- Chapters data (concepts, practice with step-by-step solutions, mixed-type quizzes)
- Reusable React components (SubjectList, ChapterTabs, ConceptSection, PracticeSection, QuizEngine, LevelTracker, ResultModal)
- XP/Level/Rank tracker with streaks
- TailwindCSS for clean, responsive UI

## Quick start (Windows PowerShell)

```powershell
# From your workspace root
cd .\math6-react
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Structure

- `src/data/math6.json` — database-friendly JSON with chapters, practice, quiz questions, difficulty
- `src/components/*` — reusable UI components
- `src/hooks/useXP.js` — XP, levels, ranks, streaks with localStorage persistence
- `src/App.jsx` — wires everything together

## Extending data

- Add more chapters: append to `chapters` array in `math6.json` (ids should be unique)
- Add more practice problems with `q`, `answer`, `solution`
- Add more quiz questions with types: `mcq`, `fib`, or `short`

## Notes

- Tailwind is configured in `tailwind.config.js`; the `@tailwind` directives in `src/index.css` are processed by Vite/PostCSS during `npm run dev`.
- This React module lives alongside your existing SPA (`index.html`, `app.js`); they’re separate so you can iterate safely.
