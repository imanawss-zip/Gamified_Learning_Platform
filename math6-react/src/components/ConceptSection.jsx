import React from 'react'

export default function ConceptSection({ chapter }){
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-emerald-100 grid place-items-center text-2xl">📒</div>
        <div>
          <h3 className="font-bold text-lg">Interactive Notes</h3>
          <p className="text-slate-600 text-sm">Read and visualize key ideas</p>
        </div>
      </div>
      <div className="mt-3 space-y-2 text-slate-700 text-sm">
        {chapter.concepts.map((c,i)=>(
          <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white">
            {c}
          </div>
        ))}
      </div>
    </div>
  )
}
