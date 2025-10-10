import React from 'react'

const SCHOLARSHIPS = [
  { title: 'NMMS (Central)', benefits: '₹12,000/year for Classes 9–12', tag: 'Central' },
  { title: 'Junior Merit (Odisha)', benefits: 'Merit-based assistance (Class 11–12)', tag: 'State' },
]

export default function Scholarships(){
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-extrabold mb-4">Scholarships</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SCHOLARSHIPS.map((s,i)=> (
          <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft hover:shadow-glow transition duration-200 ease-in-out transform hover:-translate-y-0.5 hover:scale-[1.01]">
            <div className="text-xs mb-1 px-2 py-1 rounded-full inline-block bg-slate-100">{s.tag}</div>
            <div className="font-extrabold">{s.title}</div>
            <div className="text-slate-600 text-sm mt-1">{s.benefits}</div>
            <button className="mt-3 px-3 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition duration-200 ease-in-out">Learn more</button>
          </div>
        ))}
      </div>
    </div>
  )
}
