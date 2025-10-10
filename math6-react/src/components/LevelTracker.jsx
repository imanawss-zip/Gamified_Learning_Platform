import React from 'react'

export default function LevelTracker({ levelInfo, points, streak, rank }){
  return (
    <div className="flex items-center gap-3">
      <div className="w-40 bg-slate-200 rounded-full overflow-hidden h-3">
        <div className="h-full bg-gradient-to-r from-amber-400 to-rose-500" style={{ width: `${levelInfo.progressPct}%` }} />
      </div>
      <span className="text-sm text-slate-600">Lvl {levelInfo.level}</span>
      <div className="px-2 py-1 rounded-lg bg-slate-100 text-sm">XP {points}</div>
      <div className="px-2 py-1 rounded-lg bg-slate-100 text-sm">Streak {streak}</div>
      <div className="px-2 py-1 rounded-lg bg-slate-100 text-sm">{rank}</div>
    </div>
  )
}
