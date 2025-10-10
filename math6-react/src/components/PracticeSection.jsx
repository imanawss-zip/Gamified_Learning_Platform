import React, { useState } from 'react'

export default function PracticeSection({ chapter, onGain }){
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const check = (idx, user) => {
    const item = chapter.practice[idx]
    const correct = (user||'').trim().toLowerCase() === item.answer.toLowerCase()
    if (correct) { setScore(s=>s+1); onGain?.(5) }
    alert((correct? '✅ Correct: ' : '❌ Not quite. ') + item.solution)
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 grid place-items-center text-2xl">🧩</div>
          <div>
            <h3 className="font-bold text-lg">Practice</h3>
            <p className="text-slate-600 text-sm">Step-by-step with feedback</p>
          </div>
        </div>
        <div className="text-sm text-slate-600">Score: <span className="font-bold">{score}</span></div>
      </div>
      <div className="mt-3 space-y-3">
        {chapter.practice.map((p, i) => (
          <div key={i} className="p-3 rounded-xl border flex items-center justify-between gap-3">
            <div className="text-sm">{i+1}. {p.q}</div>
            <div className="flex items-center gap-2">
              <input type="text" placeholder="Answer" className="px-3 py-1.5 rounded-lg border border-slate-300" onKeyDown={(e)=>{ if(e.key==='Enter') check(i, e.target.value) }} />
              <button type="button" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition duration-200 ease-in-out" onClick={(e)=>{
                const parent = e.currentTarget.parentElement
                const input = parent.querySelector('input')
                check(i, input.value)
              }}>Check</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
