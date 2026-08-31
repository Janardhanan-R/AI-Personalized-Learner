import { ArrowRight } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import LoadingScreen from '../components/LoadingScreen'
import ProgressBar from '../components/ProgressBar'
import FreeModelNote from '../components/FreeModelNote'

export default function AssessmentResult() {
  const { assessmentResult, generatePathAndRecommendations, loading, error } = useLearner()
  const result = assessmentResult

  if (!result) return null

  if (loading === 'path') {
    return (
      <LoadingScreen
        title="Generating your personalized learning path"
        subtitle="We are building prerequisite-aware recommendations, resources, and a roadmap from your assessment."
      />
    )
  }

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Assessment Result</p>
      <div className="mt-2">
        <FreeModelNote />
      </div>
      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
      <h1 className="mt-3 text-3xl font-semibold">Your Assessment Result</h1>
      <div className="card mt-6">
        <p className="text-4xl font-semibold text-slate-900">
          {result.score} / {result.total}
        </p>
        <p className="mt-4 text-sm uppercase tracking-wide text-slate-500">Estimated Level</p>
        <p className="text-2xl font-semibold text-indigo-700">{result.level}</p>
        {result.summary ? <p className="mt-4 text-sm text-slate-600">{result.summary}</p> : null}
      </div>

      <div className="card mt-4">
        <h2 className="text-lg font-semibold">Skills Identified</h2>
        <div className="mt-4 space-y-4">
          {result.skills.map((skill) => (
            <ProgressBar key={skill.skill} value={skill.percent} label={skill.skill} />
          ))}
        </div>
      </div>

      <div className="card mt-4">
        <h2 className="text-lg font-semibold">Your Skill Gaps</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {result.skillGaps.map((gap) => (
            <li key={gap}>{gap}</li>
          ))}
        </ul>
      </div>

      <button type="button" className="btn-primary mt-6 w-full" onClick={generatePathAndRecommendations}>
        Generate My Learning Path <ArrowRight size={16} />
      </button>
    </div>
  )
}
