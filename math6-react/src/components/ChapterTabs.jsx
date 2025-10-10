import React, { useState } from 'react'

export default function ChapterTabs({ chapter }){
  const tabs = ['Concepts','Examples','Outcomes']
  const [active, setActive] = useState('Concepts')
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft">
      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl w-full max-w-md">
        {tabs.map(t => (
          <button key={t}
            className={`flex-1 py-2 rounded-lg text-sm ${active===t?'bg-white shadow text-brand-700 font-semibold':''}`}
            onClick={()=>setActive(t)}
          >{t}</button>
        ))}
      </div>
      <div className="mt-4 text-sm text-slate-700">
        {active==='Concepts' && <ul className="list-disc ml-4 space-y-1">{chapter.concepts.map((c,i)=>(<li key={i}>{c}</li>))}</ul>}
        {active==='Examples' && <ul className="list-disc ml-4 space-y-1">{chapter.examples.map((c,i)=>(<li key={i}>{c}</li>))}</ul>}
        {active==='Outcomes' && <ul className="list-disc ml-4 space-y-1">{chapter.outcomes.map((c,i)=>(<li key={i}>{c}</li>))}</ul>}
      </div>
    </div>
  )
}
