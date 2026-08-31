import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'

export default function Recommendations() {
  const { recommendations, explainWhy, loading, setView } = useLearner()
  const [active, setActive] = useState(null)
  const [text, setText] = useState('')

  async function onWhy(item) {
    setActive(item)
    setText('')
    try {
      const explanation = await explainWhy(item)
      setText(explanation)
    } catch (err) {
      setText(err.message || 'Could not explain this resource.')
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold">Recommended For You</h1>
      <p className="mt-2 text-sm text-slate-600">
        Courses and official resources chosen from your goal, assessment, and skill gaps. Every link opens a real public resource.
      </p>

      <div className="mt-6 grid gap-4">
        {recommendations.map((item) => (
          <article key={item.url} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {item.skill} · {item.level} · Duration: {item.duration}
                </p>
              </div>
              {item.provider ? (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{item.provider}</span>
              ) : null}
            </div>
            {item.description ? <p className="mt-3 text-sm text-slate-600">{item.description}</p> : null}
            <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              <p className="font-medium">Why this is recommended</p>
              <p className="mt-1">{item.why}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="btn-primary" href={item.url} target="_blank" rel="noreferrer">
                Open Resource <ExternalLink size={14} />
              </a>
              <button type="button" className="btn-secondary" onClick={() => onWhy(item)}>
                Why This?
              </button>
            </div>
          </article>
        ))}
      </div>

      <button type="button" className="btn-primary mt-6" onClick={() => setView('path')}>
        View My Learning Path
      </button>

      {active ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold">Why this resource?</h3>
            <p className="mt-1 text-sm text-slate-500">{active.title}</p>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              {loading === 'explain' && !text ? 'Preparing a personalized explanation…' : text}
            </p>
            <div className="mt-5 flex justify-end">
              <button type="button" className="btn-secondary" onClick={() => setActive(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
