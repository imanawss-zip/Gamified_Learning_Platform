import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useFX } from '../hooks/useFX.js'

const games = [
  { to: '/games/treasure-hunt', icon: '🗺️', title: 'Treasure Hunt', desc: 'Solve clues to unlock chests and collect coins.' },
  { to: '/games/race-car', icon: '🏎️', title: 'Math Race Car', desc: 'Answer fast to speed ahead and win the race.' },
  { to: '/games/escape-room', icon: '🔐', title: 'Escape Room', desc: 'Crack math locks to escape before time runs out.' },
  { to: '/games/sudoku', icon: '🧩', title: 'Math Sudoku', desc: 'Fill the 4×4 grid with no repeats (rows, cols, 2×2).' },
  { to: '/games/mystery-box', icon: '🎁', title: 'Mystery Box Spin Wheel', desc: 'Spin the box to earn random XP rewards.' },
]

export default function GamesHub(){
  const { enabled } = useFX()
  return (
    <div className="min-h-[70vh]">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold">Games Hub</h1>
        <div className="text-sm text-slate-500">Boost your skills through play {enabled ? '• FX On' : '• FX Off'}</div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {games.map((g,i)=> (
          <motion.div
            key={g.to}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i*0.05 }}
            className="bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-5 shadow-soft hover:shadow-glow"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 grid place-items-center text-3xl text-white shadow-glow">
                <span>{g.icon}</span>
              </div>
              <div className="flex-1">
                <div className="font-extrabold text-lg">{g.title}</div>
                <p className="text-slate-600 text-sm mt-1">{g.desc}</p>
                <Link to={g.to} className="inline-flex items-center gap-2 mt-3 px-3 py-2 rounded-xl bg-brand-600 text-white hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
                  Play Now <span>→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
