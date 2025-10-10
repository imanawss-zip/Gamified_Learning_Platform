import { useEffect, useMemo, useState } from 'react'

const LEVELS = [0, 100, 250, 450, 700, 1000]
const RANKS = [
  { name: 'Rookie', min: 0 },
  { name: 'Intermediate', min: 150 },
  { name: 'Advanced', min: 400 },
  { name: 'Pro', min: 800 },
]

export function useXP(){
  const [points, setPoints] = useState(()=> Number(localStorage.getItem('eq_m6_points')||0))
  const [streak, setStreak] = useState(()=> Number(localStorage.getItem('eq_m6_streak')||0))

  useEffect(()=>{ localStorage.setItem('eq_m6_points', String(points)) }, [points])
  useEffect(()=>{ localStorage.setItem('eq_m6_streak', String(streak)) }, [streak])

  const levelInfo = useMemo(()=>{
    let level = 1
    for (let i=0;i<LEVELS.length;i++) if (points >= LEVELS[i]) level = i+1
    const curBase = LEVELS[level-1] ?? 0
    const nextBase = LEVELS[level] ?? (LEVELS[LEVELS.length-1] + 200)
    const span = nextBase - curBase
    const progressPct = Math.min(100, Math.round(((points - curBase) / span) * 100))
    return { level, progressPct }
  }, [points])

  const rank = useMemo(()=>{
    let r = RANKS[0].name
    for (const rk of RANKS) if (points >= rk.min) r = rk.name
    return r
  }, [points])

  const addPoints = (p) => { setPoints(v=>v+p); setStreak(s=>s+1) }
  const resetStreak = () => setStreak(0)

  return { points, levelInfo, streak, rank, addPoints, resetStreak }
}
