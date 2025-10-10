import React, { useEffect, useMemo, useState } from 'react'
import questions from '../data/gameQuestions.json'
import { useModalA11y } from '../utils/a11y.js'
import { confettiBurst, playBeep } from '../utils/fx.js'
import { useFX } from '../hooks/useFX.js'
import { Link } from 'react-router-dom'

function norm(s){ return (s||'').toString().trim().toLowerCase().replace(/[\s,]/g,'') }

export default function EscapeRoom({ onClose, onXP, fxEnabled }){
  const locks = useMemo(()=> questions.escape, [])
  const [idx, setIdx] = useState(0)
  const [val, setVal] = useState('')
  const [time, setTime] = useState(90)
  const [won, setWon] = useState(false)
  const modalRef = useModalA11y(onClose)
  const { enabled } = useFX()
  const useFx = (fxEnabled === undefined ? enabled : fxEnabled)

  useEffect(()=>{
    if (won) return
    const id = setInterval(()=> setTime(t=> t>0? t-1 : 0), 1000)
    return ()=> clearInterval(id)
  }, [won])

  useEffect(()=>{ if (idx >= locks.length) { setWon(true); onXP?.(50); confettiBurst({ enabled: useFx }) } }, [idx])

  const submit = () => {
    const cur = locks[idx]
    if (!cur) return
    if (norm(val) === norm(cur.a)){
  onXP?.(15)
  playBeep({ enabled: useFx, freq: 920 })
      setIdx(i=>i+1)
      setVal('')
    }
  }

  const cur = locks[idx]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="er-title">
      <div ref={modalRef} className="relative max-w-3xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div id="er-title" className="font-extrabold">Escape Room • Math Edition</div>
          <div className="px-2 py-1 rounded-lg bg-rose-100 text-rose-700 border">⏱ {time}s</div>
          <div className="flex items-center gap-2">
            <Link to="/games" className="px-3 py-1.5 rounded-lg bg-white border hover:bg-slate-50">← Games</Link>
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
          </div>
        </div>
        <div className="p-5">
          {won ? (
            <div className="grid place-items-center h-72">
              <div className="text-6xl">🚪✨</div>
              <div className="mt-3 font-extrabold text-emerald-700">You Escaped! +50 XP</div>
            </div>
          ) : time === 0 ? (
            <div className="grid place-items-center h-72">
              <div className="text-6xl">⛔</div>
              <div className="mt-3 font-extrabold text-rose-700">Time Up! Try again</div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-slate-600 text-sm">Unlock {idx+1} / {locks.length} — {cur?.type}</div>
              <div className="p-4 rounded-xl bg-white border shadow-sm">
                <div className="text-slate-700">{cur?.q}</div>
                <div className="mt-3 flex items-center gap-2">
                  <input value={val} onChange={e=>setVal(e.target.value)} placeholder="Answer" className="px-3 py-2 rounded-lg border border-slate-300" />
                  <button onClick={submit} className="px-3 py-2 rounded-lg bg-indigo-600 text-white">Unlock</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
