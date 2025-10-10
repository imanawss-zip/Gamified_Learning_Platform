import React from 'react'

export default function Leaderboard(){
  const data = JSON.parse(localStorage.getItem('eq_progress')||'{"points":0,"streak":0,"level":1}')
  const profile = JSON.parse(localStorage.getItem('eq_profile')||'{"name":"You"}')
  const peers = [
    { name: 'Aarav', points: 230, streak: 4 },
    { name: 'Zoya', points: 190, streak: 3 },
    { name: profile.name, points: data.points||0, streak: data.streak||0 },
    { name: 'Kabir', points: 120, streak: 2 },
  ].sort((a,b)=>b.points-a.points)
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
      <h1 className="text-2xl font-extrabold mb-4">Leaderboard</h1>
      <div className="divide-y">
        {peers.map((p,i)=> (
          <div key={p.name} className={`flex items-center justify-between py-3 ${i===0?'bg-amber-50':''} px-3 rounded-xl`}>
            <div className="flex items-center gap-3"><div className="w-8 text-center font-extrabold">{i+1}</div><div className="font-semibold">{p.name}</div></div>
            <div className="flex items-center gap-4 text-sm">
              <span className="px-2 py-1 rounded bg-slate-100">Points: <b>{p.points}</b></span>
              <span className="px-2 py-1 rounded bg-slate-100">Streak: <b>{p.streak}</b></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
