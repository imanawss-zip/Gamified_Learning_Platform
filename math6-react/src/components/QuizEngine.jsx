import React, { useMemo, useState } from 'react'

function sample(arr, n){
  const copy = [...arr]
  const out = []
  while (copy.length && out.length < n){
    const i = Math.floor(Math.random()*copy.length)
    out.push(copy.splice(i,1)[0])
  }
  return out
}

export default function QuizEngine({ chapter, onResult }){
  const questions = useMemo(()=>sample(chapter.quiz, Math.min(10, Math.max(5, chapter.quiz.length))), [chapter.id])
  const [answers, setAnswers] = useState({})
  const [start] = useState(Date.now())

  const set = (id, val) => setAnswers(a=>({...a, [id]: val}))

  const submit = () => {
    let correct = 0
    questions.forEach(q => {
      const a = (answers[q.id] ?? '').toString().trim().toLowerCase()
      const exp = q.type === 'mcq' ? q.options[q.answer].toString().trim().toLowerCase() : q.answer.toString().trim().toLowerCase()
      if (a === exp) correct += 1
    })
    const total = questions.length
    const points = 10 + correct * 2
    const accuracy = Math.round((correct/total)*100)
    const timeTaken = Math.round((Date.now() - start)/1000)
    onResult?.({ correct, total, points, accuracy, timeTaken })
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-rose-100 grid place-items-center text-2xl">📝</div>
          <div>
            <h3 className="font-bold text-lg">Quiz</h3>
            <p className="text-slate-600 text-sm">Instant feedback, mixed types</p>
          </div>
        </div>
        <button onClick={submit} className="px-3 py-2 rounded-lg bg-rose-600 text-white">Submit</button>
      </div>
      <div className="mt-4 space-y-4">
        {questions.map((q, idx) => (
          <Question key={q.id} q={{...q, idx}} value={answers[q.id] ?? ''} onChange={(v)=>set(q.id, v)} />
        ))}
      </div>
    </div>
  )
}

function Question({ q, value, onChange }){
  return (
    <div className="p-3 rounded-xl border">
      <div className="font-semibold mb-2">{q.idx+1}. {q.text}</div>
      {q.type === 'mcq' && (
        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt, i) => (
            <label key={i} className="flex items-center gap-2">
              <input type="radio" name={q.id} checked={value===opt} onChange={()=>onChange(opt)} />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      )}
      {q.type === 'fib' && (
        <input type="text" className="px-3 py-2 rounded-lg border border-slate-300" placeholder="Your answer" value={value} onChange={(e)=>onChange(e.target.value)} />
      )}
      {q.type === 'short' && (
        <textarea rows="2" className="w-full px-3 py-2 rounded-lg border border-slate-300" placeholder="Brief answer" value={value} onChange={(e)=>onChange(e.target.value)} />
      )}
      <div className="mt-2 text-xs text-slate-600">Difficulty: {q.difficulty}</div>
    </div>
  )
}
