import React, { useMemo, useState } from 'react'
import { useModalA11y } from '../utils/a11y.js'
import { playBeep, confettiBurst } from '../utils/fx.js'
import { useFX } from '../hooks/useFX.js'
import { Link } from 'react-router-dom'

const REWARDS = [
  { label: '+10 XP', value: 10, weight: 4 },
  { label: '+20 XP', value: 20, weight: 3 },
  { label: '+30 XP', value: 30, weight: 2 },
  { label: '+50 XP', value: 50, weight: 1 },
]

function pickWeighted(items){
  const total = items.reduce((s,i)=>s+i.weight,0)
  let roll = Math.random()*total
  for(const it of items){
    if((roll -= it.weight) <= 0) return it
  }
  return items[0]
}

export default function MysteryBox({ onClose, onXP, fxEnabled }){
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const modalRef = useModalA11y(onClose)
  const { enabled } = useFX()
  const useFx = (fxEnabled === undefined ? enabled : fxEnabled)

  const rewards = useMemo(()=>REWARDS, [])

  const spin = () => {
    if (spinning) return
    setResult(null)
    setSpinning(true)
    const selected = pickWeighted(rewards)
    // fake spin duration
    setTimeout(()=>{
      setSpinning(false)
      setResult(selected)
      setHistory(h=>[selected, ...h].slice(0,5))
      onXP?.(selected.value)
      playBeep({ enabled: useFx, freq: 760 })
      confettiBurst({ enabled: useFx })
    }, 1400)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="mb-title">
      <div ref={modalRef} className="relative max-w-xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div id="mb-title" className="font-extrabold">Mystery Box</div>
          <div className="flex items-center gap-2">
            <Link to="/games" className="px-3 py-1.5 rounded-lg bg-white border hover:bg-slate-50">← Games</Link>
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="flex flex-col items-center gap-4">
              <div className={`w-40 h-40 rounded-3xl grid place-items-center text-5xl shadow-glow border border-slate-200 bg-gradient-to-br from-amber-100 to-rose-100 ${spinning? 'animate-pulse': ''}`}>
                🎁
              </div>
              <button onClick={spin} disabled={spinning} className="px-4 py-2 rounded-xl bg-brand-600 text-white disabled:opacity-50">
                {spinning? 'Spinning…' : 'Open Box'}
              </button>
              {result && (
                <div className="text-emerald-700 font-bold">You won {result.label}! 🎉</div>
              )}
            </div>
            <div>
              <div className="font-bold mb-2">Possible Rewards</div>
              <ul className="space-y-2">
                {rewards.map((r,i)=> (
                  <li key={i} className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2 border">
                    <span>{r.label}</span>
                    <span className="text-xs text-slate-500">odds {r.weight}/{rewards.reduce((s,i)=>s+i.weight,0)}</span>
                  </li>
                ))}
              </ul>
              {history.length>0 && (
                <div className="mt-4">
                  <div className="text-sm text-slate-500">Recent rewards</div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {history.map((h,idx)=> (
                      <span key={idx} className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-sm border border-emerald-200">{h.label}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
