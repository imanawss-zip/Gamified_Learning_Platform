import React, { useMemo, useState } from 'react'
import questions from '../data/gameQuestions.json'
import { useModalA11y } from '../utils/a11y.js'
import { playBeep, confettiBurst } from '../utils/fx.js'
import { useFX } from '../hooks/useFX.js'
import { Link } from 'react-router-dom'

function norm(s){ return (s||'').toString().trim().toLowerCase().replace(/[\s,]/g,'') }

export default function MathRaceCar({ onClose, onXP, fxEnabled }){
  const qs = useMemo(()=> questions.race, [])
  const [idx, setIdx] = useState(0)
  const [ans, setAns] = useState('')
  const [dist, setDist] = useState(0) // 0..100
  const modalRef = useModalA11y(onClose)
  const cur = qs[idx]
  const { enabled } = useFX()
  const useFx = (fxEnabled === undefined ? enabled : fxEnabled)

  const submit = () => {
    if (!ans) return
    if (norm(ans) === norm(cur.a)){
      setDist(d => Math.min(100, d + 20))
      setIdx(i => Math.min(qs.length-1, i+1))
  onXP?.(10)
  playBeep({ enabled: useFx, freq: 900 })
    } else {
      setDist(d => Math.max(0, d - 10))
    }
    setAns('')
  }

  const done = dist >= 100

  if (done) confettiBurst({ enabled: useFx })

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="mr-title">
      <div ref={modalRef} className="relative max-w-3xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div id="mr-title" className="font-extrabold">Math Race Car</div>
          <div className="flex items-center gap-2">
            <Link to="/games" className="px-3 py-1.5 rounded-lg bg-white border hover:bg-slate-50">← Games</Link>
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div className="h-36 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 relative overflow-hidden">
            <div className="absolute inset-x-6 bottom-6 h-2 bg-white/80 rounded-full">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-lime-500 rounded-full transition-all" style={{ width: `${dist}%` }} />
            </div>
            <div className="absolute bottom-8 left-6 text-xs text-slate-600">Start</div>
            <div className="absolute bottom-8 right-6 text-xs text-slate-600">Finish</div>
            <div className="absolute -bottom-1" style={{ left: `calc(${dist}% - 20px)` }}>
              <div className="w-10 h-10 grid place-items-center text-2xl">🏎️</div>
            </div>
          </div>
          {done ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">You finished the race! +30 XP</div>
          ) : (
            <div className="p-4 rounded-xl bg-white border shadow-sm">
              <div className="text-slate-700">{idx+1}. {cur.q}</div>
              <div className="mt-3 flex items-center gap-2">
                <input value={ans} onChange={e=>setAns(e.target.value)} placeholder="Answer" className="px-3 py-2 rounded-lg border border-slate-300" />
                <button onClick={submit} className="px-3 py-2 rounded-lg bg-indigo-600 text-white">Go!</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
