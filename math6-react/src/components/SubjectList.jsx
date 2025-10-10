import React from 'react'

export default function SubjectList({ chapters, currentId, onSelect }){
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft">
      <h2 className="text-lg font-bold mb-3">Chapters</h2>
      <div className="grid gap-2">
        {chapters.map(c => (
          <button key={c.id}
            className={`text-left p-3 rounded-xl border card-hover ${c.id===currentId? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'}`}
            onClick={()=>onSelect(c.id)}
            type="button"
            aria-pressed={c.id===currentId}
          >
            <div className="font-semibold">{c.title}</div>
            <div className="text-xs text-slate-600">{c.tags.join(' • ')}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
