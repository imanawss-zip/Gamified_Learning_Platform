import React, { useMemo, useState } from 'react'
import questions from '../data/gameQuestions.json'
import { useModalA11y } from '../utils/a11y.js'
import { confettiBurst, playBeep } from '../utils/fx.js'
import { useFX } from '../hooks/useFX.js'
import { Link } from 'react-router-dom'

const pathPoints = [
  { x: 10, y: 70 }, { x: 25, y: 60 }, { x: 40, y: 50 }, { x: 55, y: 40 }, { x: 70, y: 30 }
]

function normalize(s){
  return (s||'').toString().trim().toLowerCase().replace(/[\s,]/g,'').replace(/\u2212/g,'-')
}

export default function TreasureHunt({ onClose, onXP, fxEnabled }){
  const qs = useMemo(()=> questions.treasureHunt, [])
  const [index, setIndex] = useState(0)
  const [val, setVal] = useState('')
  const [chests, setChests] = useState([]) // unlocked indexes
  const [coins, setCoins] = useState(0)
  const modalRef = useModalA11y(onClose)
  const { enabled } = useFX()
  const useFx = (fxEnabled === undefined ? enabled : fxEnabled)

  const cur = qs[index]

  const submit = () => {
    if (!val) return
    if (normalize(val) === normalize(cur.a)){
      const nextIdx = Math.min(index+1, qs.length-1)
      setChests(c => [...new Set([...c, index])])
      setCoins(c => c + 10)
      onXP?.(15) // reward
      playBeep({ enabled: useFx, freq: 880 })
      if (index < qs.length-1) setIndex(nextIdx)
      else {
        // finished
        onXP?.(50)
        confettiBurst({ enabled: useFx })
      }
      setVal('')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="th-title">
      <div ref={modalRef} className="relative max-w-4xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div id="th-title" className="font-extrabold">Treasure Hunt • Math Adventure</div>
          <div className="flex items-center gap-2">
            <Link to="/games" className="px-3 py-1.5 rounded-lg bg-white border hover:bg-slate-50">← Games</Link>
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative h-96 lg:h-[28rem] bg-gradient-to-br from-amber-50 to-rose-50">
            {/* Map Path */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <polyline points={pathPoints.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
              {pathPoints.map((p,i)=> (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="3" fill={i<=index? '#10b981':'#94a3b8'} />
                  <text x={p.x+3} y={p.y-3} fontSize="3" fill="#0f172a">{i+1}</text>
                </g>
              ))}
            </svg>
            {/* Chests */}
            {pathPoints.map((p,i)=> (
              <div key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%,-50%)' }}>
                <div className={`w-10 h-10 grid place-items-center rounded-xl border text-xl shadow ${chests.includes(i)?'bg-amber-200 border-amber-300':'bg-white border-slate-200'}`}>
                  {chests.includes(i)? '🪙':'🧰'}
                </div>
              </div>
            ))}
            {/* Coins */}
            <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-800 font-semibold">Coins: {coins}</div>
          </div>
          <div className="p-4 space-y-4">
            <div className="text-sm text-slate-600">Solve to unlock the next chest</div>
            <div className="p-4 rounded-xl bg-white border shadow-sm">
              <div className="text-slate-700">{index+1}. {cur.q}</div>
              <div className="mt-3 flex items-center gap-2">
                <input value={val} onChange={e=>setVal(e.target.value)} placeholder="Your answer" className="px-3 py-2 rounded-lg border border-slate-300" />
                <button onClick={submit} className="px-3 py-2 rounded-lg bg-emerald-600 text-white">Unlock</button>
              </div>
            </div>
            <div className="text-xs text-slate-500">Correct answers give coins and XP. Unlock all to finish!</div>
          </div>
        </div>
      </div>
    </div>
  )
}
