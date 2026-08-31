import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { DOMAINS, WEEKLY_HOURS } from '../data/constants'
import { useLearner } from '../context/LearnerContext'
import FreeModelNote from '../components/FreeModelNote'

const EMPTY = {
  goal: '',
  domain: '',
  targetRole: '',
  background: '',
  weeklyHours: '',
}

export default function Onboarding() {
  const { saveProfile } = useLearner()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.goal.trim()) nextErrors.goal = 'Please describe your learning goal.'
    if (!form.domain) nextErrors.domain = 'Please select a domain.'
    if (!form.targetRole.trim()) nextErrors.targetRole = 'Please enter a target role.'
    if (!form.background.trim()) nextErrors.background = 'Please describe your current background.'
    if (!form.weeklyHours) nextErrors.weeklyHours = 'Please select weekly study hours.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    saveProfile({
      goal: form.goal.trim(),
      domain: form.domain,
      targetRole: form.targetRole.trim(),
      background: form.background.trim(),
      weeklyHours: form.weeklyHours,
    })
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Personalized Learning</p>
      <div className="mt-2">
        <FreeModelNote />
      </div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Build Your Personalized Learning Path</h1>
      <p className="mt-3 text-slate-600">
        Tell us about your goal and we&apos;ll create a learning roadmap tailored to your current level.
      </p>

      <form className="card mt-8 space-y-5" onSubmit={submit}>
        <div>
          <label className="label" htmlFor="goal">Your Learning Goal</label>
          <textarea
            id="goal"
            className="input min-h-[96px]"
            placeholder="Example: I want to become an AI/ML Engineer and build real-world AI applications."
            value={form.goal}
            onChange={(e) => update('goal', e.target.value)}
          />
          {errors.goal ? <p className="mt-1 text-xs text-red-600">{errors.goal}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="domain">Domain</label>
          <select id="domain" className="input" value={form.domain} onChange={(e) => update('domain', e.target.value)}>
            <option value="">Select a domain</option>
            {DOMAINS.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
          {errors.domain ? <p className="mt-1 text-xs text-red-600">{errors.domain}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="role">Target Role</label>
          <input
            id="role"
            className="input"
            placeholder="AI/ML Engineer"
            value={form.targetRole}
            onChange={(e) => update('targetRole', e.target.value)}
          />
          {errors.targetRole ? <p className="mt-1 text-xs text-red-600">{errors.targetRole}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="background">Current Background</label>
          <textarea
            id="background"
            className="input min-h-[96px]"
            placeholder="Example: I know basic Python and C. I have completed an introductory programming course but haven't studied machine learning."
            value={form.background}
            onChange={(e) => update('background', e.target.value)}
          />
          {errors.background ? <p className="mt-1 text-xs text-red-600">{errors.background}</p> : null}
        </div>

        <div>
          <label className="label" htmlFor="hours">Weekly Study Hours</label>
          <select
            id="hours"
            className="input"
            value={form.weeklyHours}
            onChange={(e) => update('weeklyHours', e.target.value)}
          >
            <option value="">Select weekly hours</option>
            {WEEKLY_HOURS.map((hours) => (
              <option key={hours} value={hours}>
                {hours}
              </option>
            ))}
          </select>
          {errors.weeklyHours ? <p className="mt-1 text-xs text-red-600">{errors.weeklyHours}</p> : null}
        </div>

        <button type="submit" className="btn-primary w-full">
          Continue to Skill Assessment <ArrowRight size={16} />
        </button>
      </form>
    </div>
  )
}
