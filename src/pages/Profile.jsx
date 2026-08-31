import { useState } from 'react'
import { useLearner } from '../context/LearnerContext'

export default function Profile() {
  const {
    learnerProfile,
    assessmentResult,
    stats,
    resetAll,
    regeneratePath,
    loading,
  } = useLearner()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <p className="mt-1 text-sm text-slate-500">Your onboarding details and saved progress.</p>

      <div className="card mt-6 space-y-3 text-sm">
        <Row label="Learning goal" value={learnerProfile.goal} />
        <Row label="Domain" value={learnerProfile.domain} />
        <Row label="Target role" value={learnerProfile.targetRole} />
        <Row label="Background" value={learnerProfile.background} />
        <Row label="Weekly hours" value={learnerProfile.weeklyHours} />
        <Row label="Current level" value={assessmentResult.level} />
        <Row label="Quiz score" value={`${assessmentResult.score} / ${assessmentResult.total}`} />
        <Row label="Overall progress" value={`${stats.overall}%`} />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" className="btn-secondary" onClick={regeneratePath} disabled={loading === 'path'}>
          {loading === 'path' ? 'Regenerating…' : 'Regenerate Learning Path'}
        </button>
        <button type="button" className="btn-primary bg-red-600 hover:bg-red-700" onClick={() => setConfirming(true)}>
          Reset My Learning Data
        </button>
      </div>

      {confirming ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold">Reset all learning data?</h3>
            <p className="mt-2 text-sm text-slate-600">
              This will clear your profile, quiz, learning path, progress, and chat history from this browser. This cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setConfirming(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn-primary bg-red-600 hover:bg-red-700"
                onClick={() => {
                  resetAll()
                  setConfirming(false)
                }}
              >
                Reset Learning Data
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 whitespace-pre-wrap text-slate-800">{value}</p>
    </div>
  )
}
