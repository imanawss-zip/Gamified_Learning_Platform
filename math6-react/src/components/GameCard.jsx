import React from 'react'

export default function GameCard({ title, icon, description, onOpen }) {
  return (
    <button onClick={onOpen} className="group text-left w-full bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-5 shadow-soft hover:shadow-glow transition transform hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 grid place-items-center text-3xl text-white shadow-glow">
          <span>{icon}</span>
        </div>
        <div className="flex-1">
          <div className="font-extrabold text-lg">{title}</div>
          <p className="text-slate-600 text-sm mt-1">{description}</p>
          <div className="mt-3 inline-flex items-center gap-2 text-brand-700 font-semibold">Play now <span className="transition group-hover:translate-x-1">→</span></div>
        </div>
      </div>
    </button>
  )
}
