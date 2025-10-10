import React, { useMemo, useState } from 'react'
import { useModalA11y } from '../utils/a11y.js'
import { confettiBurst, playBeep } from '../utils/fx.js'
import { useFX } from '../hooks/useFX.js'
import { Link } from 'react-router-dom'

const PRESETS = {
  easy: {
    grid: [
      [1, 0, 0, 4],
      [0, 4, 0, 0],
      [0, 1, 4, 0],
      [4, 0, 0, 1]
    ],
    solution: [
      [1,2,3,4],
      [3,4,1,2],
      [2,1,4,3],
      [4,3,2,1]
    ]
  },
  medium: {
    grid: [
      [0, 2, 0, 0],
      [0, 0, 1, 0],
      [2, 0, 0, 3],
      [0, 3, 0, 1]
    ],
    solution: [
      [1,2,3,4],
      [3,4,1,2],
      [2,1,4,3],
      [4,3,2,1]
    ]
  },
  hard: {
    grid: [
      [0,0,0,0],
      [0,0,0,0],
      [0,0,0,0],
      [0,0,0,0],
    ],
    solution: [
      [1,2,3,4],
      [3,4,1,2],
      [2,1,4,3],
      [4,3,2,1]
    ]
  }
}

export default function MathSudoku({ onClose, onXP, fxEnabled }){
  const [level, setLevel] = useState('easy')
  const puzzle = useMemo(()=> PRESETS[level], [level])
  const [grid, setGrid] = useState(puzzle.grid.map(r=>r.slice()))
  const [hint, setHint] = useState('Fill 1..4; row and column must not repeat; each 2×2 subgrid must also be unique.')
  const modalRef = useModalA11y(onClose)
  const { enabled } = useFX()
  const useFx = (fxEnabled === undefined ? enabled : fxEnabled)

  const setCell = (r,c,v) => {
    const n = Number(v)
    if (!Number.isFinite(n)) return
    setGrid(g=>{
      const cp = g.map(row=>row.slice())
      cp[r][c] = Math.max(0, Math.min(4, n))
      return cp
    })
  }

  const check = () => {
    // validate rows/cols 1..4 no repeats
    for (let r=0; r<4; r++){
      const seen = new Set()
      for (let c=0; c<4; c++){
        const v = grid[r][c]
        if (v===0) return setHint('Some cells are empty.')
        if (seen.has(v)) return setHint('Row conflict detected.')
        seen.add(v)
      }
    }
    for (let c=0; c<4; c++){
      const seen = new Set()
      for (let r=0; r<4; r++){
        const v = grid[r][c]
        if (seen.has(v)) return setHint('Column conflict detected.')
        seen.add(v)
      }
    }
    // 2x2 subgrids
    for (let br=0; br<4; br+=2){
      for (let bc=0; bc<4; bc+=2){
        const seen = new Set()
        for (let r=br; r<br+2; r++){
          for (let c=bc; c<bc+2; c++){
            const v = grid[r][c]
            if (seen.has(v)) return setHint('Subgrid conflict detected.')
            seen.add(v)
          }
        }
      }
    }
    setHint('Looks valid! 🎉 +25 XP')
    onXP?.(25)
    playBeep({ enabled: useFx, freq: 880 })
    setTimeout(()=> confettiBurst({ enabled: useFx }), 50)
  }

  const reset = () => {
    setGrid(puzzle.grid.map(r=>r.slice()))
    setHint('Fill 1..4; row and column must not repeat; each 2×2 subgrid must also be unique.')
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="sudoku-title">
      <div ref={modalRef} className="relative max-w-3xl w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div id="sudoku-title" className="font-extrabold">Math Sudoku / Grid Puzzle</div>
          <div className="flex items-center gap-2">
            <Link to="/games" className="px-3 py-1.5 rounded-lg bg-white border hover:bg-slate-50">← Games</Link>
            <button onClick={onClose} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200">✕</button>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm">
            <label htmlFor="sudoku-diff">Difficulty</label>
            <select id="sudoku-diff" value={level} onChange={e=>{ setLevel(e.target.value); setGrid(PRESETS[e.target.value].grid.map(r=>r.slice())); setHint('Fill 1..4; row and column must not repeat; each 2×2 subgrid must also be unique.') }} className="px-3 py-2 rounded-lg border">
              <option value="easy">easy</option>
              <option value="medium">medium</option>
              <option value="hard">hard</option>
            </select>
          </div>
          <div className="grid grid-cols-4 gap-2 w-64">
            {grid.map((row,r)=> row.map((v,c)=> (
              <input aria-label={`Row ${r+1} Column ${c+1}`} key={`${r}-${c}`} value={v||''} onChange={e=>setCell(r,c,e.target.value)} className="w-14 h-14 text-center text-xl rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-400" />
            )))}
          </div>
          <div className="text-slate-600 text-sm">{hint}</div>
          <div className="flex items-center gap-2">
            <button onClick={check} className="px-3 py-2 rounded-lg bg-emerald-600 text-white">Check</button>
            <button onClick={reset} className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200">Reset</button>
          </div>
        </div>
      </div>
    </div>
  )
}
