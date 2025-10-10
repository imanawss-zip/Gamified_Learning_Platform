import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import './index.css'
import App from './App.jsx'
import Welcome from './pages/Welcome.jsx'
import Leaderboard from './pages/Leaderboard.jsx'
import Scholarships from './pages/Scholarships.jsx'
import GamesHub from './pages/GamesHub.jsx'
import NotFound from './pages/NotFound.jsx'
import TreasureHunt from './games/TreasureHunt.jsx'
import MathRaceCar from './games/MathRaceCar.jsx'
import EscapeRoom from './games/EscapeRoom.jsx'
import MathSudoku from './games/MathSudoku.jsx'
import MysteryBox from './games/MysteryBox.jsx'
import { useXP } from './hooks/useXP.js'
import { useFX } from './hooks/useFX.js'

function RouteWrapper(){
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="pointer-events-auto">
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}

function Layout(){
  const { levelInfo, points, streak, rank } = useXP()
  const { enabled: fxEnabled, setEnabled: setFxEnabled } = useFX()
  const [open, setOpen] = React.useState(false)
  const active = ({ isActive }) => isActive ? 'text-brand-700 bg-slate-100' : 'hover:bg-slate-100'
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white text-slate-800">
      <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-extrabold">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 grid place-items-center text-white shadow-glow">⭐</div>
            <span>EduQuest</span>
          </Link>
          <div className="hidden md:flex items-center gap-3 text-sm">
            <NavLink to="/subjects" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Subjects</NavLink>
            <NavLink to="/leaderboard" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Leaderboard</NavLink>
            <NavLink to="/scholarships" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Scholarships</NavLink>
            <NavLink to="/games" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'bg-brand-700 text-white':'bg-brand-600 text-white hover:bg-brand-700'} shadow-glow`}>Games</NavLink>
            <label className="ml-2 flex items-center gap-2 select-none cursor-pointer">
              <input type="checkbox" checked={fxEnabled} onChange={e=>setFxEnabled(e.target.checked)} />
              FX
            </label>
            <div className="hidden md:flex items-center gap-2 text-slate-500">
              <span className="px-2 py-1 rounded bg-white border">XP {points}</span>
              <span className="px-2 py-1 rounded bg-white border">Lvl {levelInfo.level}</span>
              <span className="px-2 py-1 rounded bg-white border">Streak {streak}</span>
              <span className="px-2 py-1 rounded bg-white border">{rank}</span>
            </div>
          </div>
          <button className="md:hidden px-3 py-2 rounded-lg border hover:bg-slate-100 transition duration-200" aria-label="Open menu" onClick={()=>setOpen(o=>!o)}>
            ☰
          </button>
        </div>
        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t bg-white/95 backdrop-blur">
            <div className="px-4 py-3 grid gap-2 text-sm">
              <NavLink onClick={()=>setOpen(false)} to="/subjects" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Subjects</NavLink>
              <NavLink onClick={()=>setOpen(false)} to="/leaderboard" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Leaderboard</NavLink>
              <NavLink onClick={()=>setOpen(false)} to="/scholarships" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'text-brand-700 bg-slate-100':''}`}>Scholarships</NavLink>
              <NavLink onClick={()=>setOpen(false)} to="/games" className={({isActive})=>`px-3 py-2 rounded-lg transition-all duration-200 ease-in-out hover:scale-105 ${isActive?'bg-brand-700 text-white':'bg-brand-600 text-white hover:bg-brand-700'}`}>Games</NavLink>
              <label className="px-3 py-2 rounded-lg flex items-center gap-2 select-none">
                <input type="checkbox" checked={fxEnabled} onChange={e=>setFxEnabled(e.target.checked)} /> FX
              </label>
            </div>
          </div>
        )}
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <RouteWrapper />
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}> 
          <Route index element={<Welcome />} />
          <Route path="subjects" element={<App />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="scholarships" element={<Scholarships />} />
          <Route path="games" element={<GamesHub />} />
          <Route path="games/treasure-hunt" element={<TreasureHunt />} />
          <Route path="games/race-car" element={<MathRaceCar />} />
          <Route path="games/escape-room" element={<EscapeRoom />} />
          <Route path="games/sudoku" element={<MathSudoku />} />
          <Route path="games/mystery-box" element={<MysteryBox />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
