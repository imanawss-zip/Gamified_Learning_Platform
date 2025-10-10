import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Welcome(){
  const navigate = useNavigate()
  const [grade, setGrade] = useState('')
  const [lang, setLang] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const grades = ['Class 6','Class 7','Class 8','Class 9','Class 10','Class 11','Class 12']
  const langs = ['English','हिन्दी (Hindi)','বাংলা (Bengali)','தமிழ் (Tamil)','తెలుగు (Telugu)','मराठी (Marathi)']

  function onSubmit(e){
    if (e && typeof e.preventDefault === 'function') e.preventDefault()
    setError('')
    const trimmed = name.trim()
    if (!grade || !lang || !trimmed){
      setError('Please fill all fields')
      return
    }
    const profile = { grade, language: lang, name: trimmed }
    try {
      localStorage.setItem('eq_profile', JSON.stringify(profile))
      if (!localStorage.getItem('eq_progress')){
        localStorage.setItem('eq_progress', JSON.stringify({ level:1, points:0, streak:0, rank:'Rookie', topics:{} }))
      }
    } catch (err) {
      console.error('Failed to access localStorage', err)
      setError('Unable to save your profile. Please check your browser settings and try again.')
      return
    }
    navigate('/subjects')
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-extrabold mb-2">Welcome! Tell us about you 🎉</h1>
      <p className="text-slate-600 mb-6">We’ll personalize your learning journey.</p>
  <form onSubmit={onSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft grid gap-4">
        <label className="grid gap-1">
          <span className="text-sm text-slate-600">Class / Grade</span>
          <select value={grade} onChange={e=>setGrade(e.target.value)} required className="px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-400">
            <option value="" disabled>Select Grade</option>
            {grades.map(g=> <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-slate-600">Preferred Language</span>
          <select value={lang} onChange={e=>setLang(e.target.value)} required className="px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-400">
            <option value="" disabled>Select Language</option>
            {langs.map(l=> <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label className="grid gap-1">
          <span className="text-sm text-slate-600">Full Name</span>
          <input value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Your full name" required className="px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand-400" />
        </label>
        {error && <div className="text-rose-600 text-sm">{error}</div>}
        <div className="flex items-center justify-end">
          <button type="submit" className="px-4 py-2.5 rounded-xl bg-brand-600 text-white hover:bg-brand-700 transition duration-200 ease-in-out transform hover:-translate-y-0.5 hover:scale-[1.02] shadow-glow">Save & Continue</button>
        </div>
      </form>
    </div>
  )
}
