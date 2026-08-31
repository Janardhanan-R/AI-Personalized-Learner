import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useLearner } from '../context/LearnerContext'
import ProgressBar from '../components/ProgressBar'

export default function Dashboard() {
  const { learnerProfile, assessmentResult, learningPath, skillProgress, stats, setView } = useLearner()
  const chartData = Object.entries(skillProgress || {}).map(([skill, percent]) => ({ skill, percent }))

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">A snapshot of your goal, level, and progress.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Goal</p>
          <p className="mt-1 text-lg font-semibold">{learnerProfile.targetRole}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Current Level</p>
          <p className="mt-1 text-lg font-semibold">{assessmentResult.level}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Overall Progress</p>
          <p className="mt-1 text-lg font-semibold">{stats.overall}%</p>
          <div className="mt-3">
            <ProgressBar value={stats.overall} />
          </div>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Current Learning Step</p>
          <p className="mt-1 text-lg font-semibold">{learningPath.currentStep}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Next Recommended Action</p>
          <p className="mt-1 text-lg font-semibold">{learningPath.nextAction}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Quiz Score</p>
          <p className="mt-1 text-lg font-semibold">
            {assessmentResult.score} / {assessmentResult.total}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Courses completed</p>
          <p className="mt-1 text-2xl font-semibold">{stats.coursesCompleted}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Projects completed</p>
          <p className="mt-1 text-2xl font-semibold">{stats.projectsCompleted}</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wide text-slate-500">Milestones completed</p>
          <p className="mt-1 text-2xl font-semibold">
            {stats.milestonesCompleted} / {stats.total}
          </p>
        </div>
      </div>

      <div className="card mt-4">
        <h2 className="text-lg font-semibold">Skill Development</h2>
        <div className="mt-4 space-y-4">
          {Object.entries(skillProgress).map(([skill, percent]) => (
            <ProgressBar key={skill} value={percent} label={skill} />
          ))}
        </div>
        {chartData.length ? (
          <div className="mt-8 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ left: 8, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="skill" tick={{ fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={60} />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="percent" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" className="btn-primary" onClick={() => setView('path')}>
          Continue Learning
        </button>
        <button type="button" className="btn-secondary" onClick={() => setView('mentor')}>
          Ask AI Mentor
        </button>
      </div>
    </div>
  )
}
