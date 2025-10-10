import React from 'react'

export default function ResultModal({ result, onClose }){
  if (!result) return null
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-w-md mx-auto mt-24 bg-white rounded-2xl p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-extrabold">Quiz Results</h3>
          <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-600">Score</div>
            <div className="text-2xl font-extrabold">{result.correct}/{result.total}</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-xs text-emerald-700">Accuracy</div>
            <div className="text-2xl font-extrabold">{result.accuracy}%</div>
          </div>
          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
            <div className="text-xs text-indigo-700">Time Taken</div>
            <div className="text-2xl font-extrabold">{result.timeTaken}s</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
            <div className="text-xs text-amber-700">XP Gained</div>
            <div className="text-2xl font-extrabold">{result.points}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
