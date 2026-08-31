import { useState } from 'react'

const OPTIONS = ['Too Easy', 'Easy', 'Just Right', 'Difficult', 'Too Difficult']

export default function FeedbackModal({ topic, onClose, onSubmit, loading }) {
  const [difficulty, setDifficulty] = useState('Just Right')
  const [struggle, setStruggle] = useState('')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-semibold">How difficult was this topic?</h3>
        <p className="mt-1 text-sm text-slate-500">{topic}</p>
        <div className="mt-4 space-y-2">
          {OPTIONS.map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <input
                type="radio"
                name="difficulty"
                checked={difficulty === option}
                onChange={() => setDifficulty(option)}
              />
              {option}
            </label>
          ))}
        </div>
        <label className="label mt-4">Tell us what you struggled with (optional)</label>
        <textarea
          className="input min-h-[80px]"
          value={struggle}
          onChange={(e) => setStruggle(e.target.value)}
          placeholder="Example: I understood the idea but got stuck implementing it."
        />
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
            Skip
          </button>
          <button type="button" className="btn-primary" disabled={loading} onClick={() => onSubmit({ difficulty, struggle })}>
            {loading ? 'Updating…' : 'Submit Feedback'}
          </button>
        </div>
      </div>
    </div>
  )
}
