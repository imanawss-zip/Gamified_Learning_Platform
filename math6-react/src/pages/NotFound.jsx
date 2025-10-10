import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <div className="text-center max-w-md bg-white/90 backdrop-blur border border-slate-200 rounded-2xl p-8 shadow-soft">
        <div className="text-6xl mb-2">🧭</div>
        <h1 className="text-2xl font-extrabold mb-2">Page not found</h1>
        <p className="text-slate-600 mb-6">The page you’re looking for doesn’t exist. Let’s get you back on track.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white hover:bg-brand-700 transition duration-200 ease-in-out hover:scale-[1.02] shadow-glow">Go to Welcome →</Link>
      </div>
    </div>
  )
}
