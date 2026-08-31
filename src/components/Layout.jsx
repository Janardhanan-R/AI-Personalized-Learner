import { useState } from 'react'
import { BookOpen, LayoutDashboard, Menu, MessageCircle, Route, User, X } from 'lucide-react'
import { VIEWS } from '../data/constants'
import { useLearner } from '../context/LearnerContext'
import FreeModelNote from './FreeModelNote'

const NAV = [
  { id: VIEWS.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { id: VIEWS.PATH, label: 'My Path', icon: Route },
  { id: VIEWS.RESOURCES, label: 'Resources', icon: BookOpen },
  { id: VIEWS.MENTOR, label: 'AI Mentor', icon: MessageCircle },
  { id: VIEWS.PROFILE, label: 'Profile', icon: User },
]

export default function Layout({ children }) {
  const { view, setView, learnerProfile } = useLearner()
  const [open, setOpen] = useState(false)

  const nav = (
    <nav className="space-y-1">
      {NAV.map((item) => {
        const Icon = item.icon
        const active = view === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setView(item.id)
              setOpen(false)
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
              active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icon size={18} />
            {item.label}
          </button>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:block">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Learning Path</p>
          <h1 className="mt-1 text-lg font-semibold text-slate-900">Path Recommender</h1>
          <p className="mt-2 truncate text-sm text-slate-500">{learnerProfile?.targetRole}</p>
          <div className="mt-3">
            <FreeModelNote />
          </div>
        </div>
        {nav}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <button type="button" className="rounded-lg p-2 text-slate-600" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <p className="text-sm font-semibold text-slate-900">Path Recommender</p>
          <div className="ml-auto">
            <FreeModelNote />
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>

      {open ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button type="button" className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72 bg-white p-5 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <p className="font-semibold">Menu</p>
              <button type="button" onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {nav}
          </div>
        </div>
      ) : null}
    </div>
  )
}
