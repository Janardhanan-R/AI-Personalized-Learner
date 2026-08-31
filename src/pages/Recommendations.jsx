import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'

const SECTIONS = [
  { id: 'course', title: 'Courses' },
  { id: 'tutorial', title: 'Tutorials' },
  { id: 'docs', title: 'Documentation' },
  { id: 'video', title: 'Videos' },
  { id: 'resource', title: 'Resources' },
  { id: 'project', title: 'Projects' },
  { id: 'assessment', title: 'Assessments' },
]

function tokenize(value) {
  return String(value || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2)
}

function matchesMilestone(item, step) {
  if (!item || !step) return false
  const hay = `${item.title || ''} ${item.skill || ''} ${item.description || ''} ${item.why || ''} ${item.provider || ''}`.toLowerCase()
  const skills = (step.skills || []).map((skill) => String(skill).toLowerCase())
  if (item.skill && skills.some((skill) => hay.includes(skill) || item.skill.toLowerCase() === skill)) return true
  return tokenize(step.topic).some((token) => hay.includes(token))
}

function categorize(item) {
  const explicit = String(item.type || item.kind || item.category || '').toLowerCase()
  if (SECTIONS.some((section) => section.id === explicit)) return explicit
  const hay = `${item.title || ''} ${item.url || ''} ${item.provider || ''} ${item.description || ''}`.toLowerCase()
  if (/project|capstone/.test(hay)) return 'project'
  if (/assessment|quiz|checkpoint|exam/.test(hay)) return 'assessment'
  if (/youtube|youtu\.be|video|watch\?v=/.test(hay)) return 'video'
  if (/docs\.|documentation|reference|api docs|official tutorial/.test(hay)) return 'docs'
  if (/tutorial|getting started|guide|handbook/.test(hay)) return 'tutorial'
  if (/course|coursera|edx|udacity|kaggle learn|learn\./.test(hay)) return 'course'
  return 'resource'
}

function ResourceCard({ item, onWhy, explaining }) {
  return (
    <article className="card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{item.title}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {[item.skill, item.level, item.duration ? `Duration: ${item.duration}` : '']
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
        {item.provider ? (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{item.provider}</span>
        ) : null}
      </div>
      {item.description ? <p className="mt-3 text-sm text-slate-600">{item.description}</p> : null}
      {item.why ? (
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
          <p className="font-medium">Why this is recommended</p>
          <p className="mt-1">{item.why}</p>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        {item.url ? (
          <a className="btn-primary" href={item.url} target="_blank" rel="noreferrer">
            Open Resource <ExternalLink size={14} />
          </a>
        ) : null}
        {item.url && onWhy ? (
          <button type="button" className="btn-secondary" onClick={() => onWhy(item)} disabled={explaining}>
            Why This?
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default function Recommendations() {
  const { recommendations, explainWhy, loading, setView, resourceFocus, learningPath } = useLearner()
  const [active, setActive] = useState(null)
  const [text, setText] = useState('')

  const focusedStep = useMemo(() => {
    if (!resourceFocus?.stepId) return null
    return learningPath?.steps?.find((step) => step.id === resourceFocus.stepId) || null
  }, [learningPath, resourceFocus])

  const focusedItems = useMemo(() => {
    if (!focusedStep) return null
    const items = []
    const seen = new Set()

    function add(item, type) {
      if (!item) return
      const key = item.url || `${type}-${item.title}`
      if (seen.has(key)) return
      seen.add(key)
      items.push({ ...item, type: type || categorize(item) })
    }

    for (const resource of focusedStep.resources || []) {
      add(resource)
    }
    for (const rec of recommendations || []) {
      if (matchesMilestone(rec, focusedStep)) add(rec)
    }
    if (focusedStep.project) {
      add({
        title: 'Milestone project',
        description: focusedStep.project,
        skill: (focusedStep.skills || [])[0],
      }, 'project')
    }
    if (focusedStep.assessment) {
      add({
        title: 'Milestone assessment',
        description: focusedStep.assessment,
        skill: (focusedStep.skills || [])[0],
      }, 'assessment')
    }
    return items
  }, [focusedStep, recommendations])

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

  const grouped = SECTIONS.map((section) => ({
    ...section,
    items: (focusedItems || []).filter((item) => item.type === section.id),
  })).filter((section) => section.items.length)

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold">
        {focusedStep ? focusedStep.topic : 'Recommended For You'}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {focusedStep
          ? `Courses, tutorials, documentation, videos, projects, and assessments for ${focusedStep.topic}.`
          : 'Courses and official resources chosen from your goal, assessment, and skill gaps. Every link opens a real public resource.'}
      </p>
      {focusedStep ? (
        <button type="button" className="mt-3 text-sm text-indigo-700 hover:underline" onClick={() => setView('resources')}>
          Show all recommended resources
        </button>
      ) : null}

      {focusedStep ? (
        <div className="mt-6 space-y-8">
          {grouped.length ? (
            grouped.map((section) => (
              <section key={section.id}>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{section.title}</h2>
                <div className="mt-3 grid gap-4">
                  {section.items.map((item) => (
                    <ResourceCard
                      key={item.url || item.title}
                      item={item}
                      onWhy={item.url ? onWhy : null}
                      explaining={loading === 'explain'}
                    />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <p className="text-sm text-slate-500">No resources are attached to this milestone yet.</p>
          )}
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {recommendations.map((item) => (
            <ResourceCard key={item.url} item={item} onWhy={onWhy} explaining={loading === 'explain'} />
          ))}
        </div>
      )}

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
