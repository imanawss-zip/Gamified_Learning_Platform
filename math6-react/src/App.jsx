import React, { useMemo, useState } from 'react'
import data from './data/math6.json'
import LevelTracker from './components/LevelTracker.jsx'
import SubjectList from './components/SubjectList.jsx'
import ChapterTabs from './components/ChapterTabs.jsx'
import ConceptSection from './components/ConceptSection.jsx'
import PracticeSection from './components/PracticeSection.jsx'
import QuizEngine from './components/QuizEngine.jsx'
import ResultModal from './components/ResultModal.jsx'
import { useXP } from './hooks/useXP.js'

export default function App() {
  const [currentChapterId, setCurrentChapterId] = useState(data.chapters[0].id)
  const [result, setResult] = useState(null)
  const chapter = useMemo(() => data.chapters.find(c => c.id === currentChapterId), [currentChapterId])
  const { levelInfo, points, streak, rank, addPoints, resetStreak } = useXP()

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white text-slate-800">
      <header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 grid place-items-center text-white shadow-glow">⭐</div>
            <div>
              <h1 className="text-xl font-extrabold">EduQuest • Math 6</h1>
              <p className="text-xs text-slate-500">NCERT Class 6</p>
            </div>
          </div>
          <LevelTracker levelInfo={levelInfo} points={points} streak={streak} rank={rank} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-4 gap-6 items-start">
          <aside className="lg:col-span-1">
            <SubjectList chapters={data.chapters} currentId={currentChapterId} onSelect={setCurrentChapterId} />
          </aside>
          <section className="lg:col-span-3 space-y-6">
            <ChapterTabs chapter={chapter} />
            <div className="grid md:grid-cols-2 gap-6">
              <ConceptSection chapter={chapter} />
              <PracticeSection chapter={chapter} onGain={(p)=>addPoints(p)} />
            </div>
            <QuizEngine chapter={chapter} onResult={(r)=>{ setResult(r); addPoints(r.points); }} />
          </section>
        </div>
      </main>

      <ResultModal result={result} onClose={()=>setResult(null)} />
    </div>
  )
}
