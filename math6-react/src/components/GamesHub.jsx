import React, { useState } from 'react'
import GameCard from './GameCard.jsx'
import TreasureHunt from '../games/TreasureHunt.jsx'
import MathRaceCar from '../games/MathRaceCar.jsx'
import EscapeRoom from '../games/EscapeRoom.jsx'
import MathSudoku from '../games/MathSudoku.jsx'
import MysteryBox from '../games/MysteryBox.jsx'

export default function GamesHub({ onXP }){
  const [open, setOpen] = useState(null)
  const [fxOn, setFxOn] = useState(true)

  const close = () => setOpen(null)
  const giveXP = (p) => onXP?.(p)

  return (
    <div className="space-y-4" aria-labelledby="games-hub-heading">
      <div className="flex items-center justify-between">
        <h2 id="games-hub-heading" className="text-xl font-extrabold">Games Hub</h2>
        <label className="flex items-center gap-2 text-sm select-none">
          <input type="checkbox" checked={fxOn} onChange={e=>setFxOn(e.target.checked)} />
          Enable sounds/confetti
        </label>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <GameCard title="Treasure Hunt" icon="🗺️" description="Solve to collect coins and find the treasure." onOpen={()=>setOpen('treasure')} />
        <GameCard title="Math Race Car" icon="🏎️" description="Answer fast to speed ahead and win the race." onOpen={()=>setOpen('race')} />
        <GameCard title="Escape Room" icon="🔐" description="Unlock the room by cracking math locks." onOpen={()=>setOpen('escape')} />
        <GameCard title="Math Sudoku" icon="🧩" description="Fill the grid without repeats (4×4)." onOpen={()=>setOpen('sudoku')} />
        <GameCard title="Mystery Box" icon="🎁" description="Spin for random XP rewards and streak boosts." onOpen={()=>setOpen('mystery')} />
      </div>

  {open==='treasure' && <TreasureHunt onClose={close} onXP={giveXP} fxEnabled={fxOn} />}
  {open==='race' && <MathRaceCar onClose={close} onXP={giveXP} fxEnabled={fxOn} />}
  {open==='escape' && <EscapeRoom onClose={close} onXP={giveXP} fxEnabled={fxOn} />}
  {open==='sudoku' && <MathSudoku onClose={close} onXP={giveXP} fxEnabled={fxOn} />}
  {open==='mystery' && <MysteryBox onClose={close} onXP={giveXP} fxEnabled={fxOn} />}
    </div>
  )
}
