import { useState } from 'react'
import { Check, Circle, ExternalLink } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import FeedbackModal from '../components/FeedbackModal'
import ProgressBar from '../components/ProgressBar'

function StatusIcon({ status }) {
  if (status === 'completed' || status === 'already_known') {
    return <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white"><Check size={14} /></span>
  }
  if (status === 'in_progress') {
    return <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">●</span>
  }
  return <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-slate-400"><Circle size={14} /></span>
}

export default function LearningPath() {
  const {
    learningPath,
    learnerProfile,
    stats,
    startLearning,
    markComplete,
    submitFeedback,
    regeneratePath,
    loading,
    adaptation,
  } = useLearner()
  const [openId, setOpenId] = useState(null)
  const [feedbackStep, setFeedbackStep] = useState(null)

  if (!learningPath) return null

  async function completeAndFeedback(step) {
    markComplete(step.id)
    setFeedbackStep(step)
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Your Personalized Learning Path</h1>
          <p className="mt-1 text-sm text-slate-500">Prerequisite-aware roadmap generated from your assessment.</p>
        </div>
        <button type="button" className="btn-secondary" onClick={regeneratePath} disabled={loading === 'path'}>
          {loading === 'path' ? 'Regenerating…' : 'Regenerate Learning Path'}
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Your Goal</p>
          <p className="mt-1 font-semibold">{learningPath.goal || learnerProfile.targetRole}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Estimated Duration</p>
          <p className="mt-1 font-semibold">{learningPath.estimatedDuration}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Weekly Commitment</p>
          <p className="mt-1 font-semibold">{learningPath.weeklyCommitment}</p>
        </div>
      </div>

      <div className="card mt-4">
        <p className="text-sm font-medium">Overall Progress</p>
        <div className="mt-3">
          <ProgressBar value={stats.overall} />
        </div>
        <p className="mt-3 text-sm text-slate-600">
          Completed {stats.completed} / {stats.total} milestones · Current focus: {learningPath.currentStep}
        </p>
        <p className="mt-1 text-sm text-indigo-700">Next recommended action: {learningPath.nextAction}</p>
      </div>

      {adaptation ? (
        <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm">
          <p className="font-semibold">{adaptation.title}</p>
          {adaptation.added?.length ? (
            <p className="mt-2">
              Based on your feedback, we&apos;ve added: <strong>{adaptation.added.join(', ')}</strong>
              {adaptation.insertBefore ? <> before <strong>{adaptation.insertBefore}</strong></> : null}
            </p>
          ) : null}
          <p className="mt-2 text-slate-700">Why: {adaptation.reason}</p>
        </div>
      ) : null}

      <div className="mt-8">
        {learningPath.steps.map((step, index) => {
          const open = openId === step.id
          return (
            <div key={step.id} className="relative pl-10">
              {index < learningPath.steps.length - 1 ? (
                <div className="absolute left-[13px] top-8 h-[calc(100%-8px)] w-px bg-slate-200" />
              ) : null}
              <div className="absolute left-0 top-1">
                <StatusIcon status={step.status} />
              </div>
              <article className="card mb-4">
                <button type="button" className="flex w-full items-start justify-between gap-3 text-left" onClick={() => setOpenId(open ? null : step.id)}>
                  <div>
                    <p className="text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</p>
                    <h2 className="text-lg font-semibold">{step.topic}</h2>
                    <p className="mt-1 text-sm text-slate-500">Duration: {step.duration}</p>
                    {step.status === 'already_known' ? (
                      <p className="mt-1 text-xs font-medium text-emerald-700">Completed / Already Known</p>
                    ) : null}
                    {step.adapted ? <p className="mt-1 text-xs font-medium text-indigo-700">Added from feedback</p> : null}
                  </div>
                  <span className="text-xs text-slate-400">{open ? 'Hide' : 'Details'}</span>
                </button>

                {open ? (
                  <div className="mt-4 space-y-4 text-sm">
                    <p className="text-slate-700">{step.description}</p>
                    <div>
                      <p className="font-medium">Prerequisites</p>
                      <p className="mt-1 text-slate-600">{step.prerequisites?.length ? step.prerequisites.join(', ') : 'None'}</p>
                    </div>
                    <div>
                      <p className="font-medium">Skills</p>
                      <ul className="mt-1 list-disc pl-5 text-slate-600">
                        {(step.skills || []).map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium">Resources</p>
                      <div className="mt-2 space-y-2">
                        {(step.resources || []).map((resource) => (
                          <a
                            key={resource.url}
                            className="flex items-center gap-2 text-indigo-700 hover:underline"
                            href={resource.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {resource.title} <ExternalLink size={14} />
                          </a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium">Project</p>
                      <p className="mt-1 text-slate-600">{step.project}</p>
                    </div>
                    <div>
                      <p className="font-medium">Assessment</p>
                      <p className="mt-1 text-slate-600">{step.assessment}</p>
                    </div>
                    <div>
                      <p className="font-medium">Milestone</p>
                      <p className="mt-1 text-slate-600">{step.milestone}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {step.status !== 'completed' && step.status !== 'already_known' ? (
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={(event) => {
                            event.stopPropagation()
                            startLearning(step.id)
                          }}
                        >
                          Start Learning
                        </button>
                      ) : null}
                      {step.status !== 'completed' && step.status !== 'already_known' ? (
                        <button type="button" className="btn-secondary" onClick={() => completeAndFeedback(step)}>
                          Mark Complete
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-emerald-700">Completed</span>
                      )}
                    </div>
                  </div>
                ) : null}
              </article>
            </div>
          )
        })}
      </div>

      {feedbackStep ? (
        <FeedbackModal
          topic={feedbackStep.topic}
          loading={loading === 'adapt'}
          onClose={() => setFeedbackStep(null)}
          onSubmit={async ({ difficulty, struggle }) => {
            try {
              await submitFeedback({ stepId: feedbackStep.id, difficulty, struggle })
              setFeedbackStep(null)
            } catch {
              // Keep the modal open so the OpenRouter error stays visible.
            }
          }}
        />
      ) : null}
    </div>
  )
}
