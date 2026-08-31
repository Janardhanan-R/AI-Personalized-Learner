import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { SUGGESTED_QUESTIONS } from '../data/constants'
import { useLearner } from '../context/LearnerContext'

export default function Mentor() {
  const { chatHistory, sendMentorMessage, loading, learningPath, assessmentResult } = useLearner()
  const [message, setMessage] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  function submit(event) {
    event.preventDefault()
    const trimmed = message.trim()
    if (!trimmed || loading === 'chat') return
    sendMentorMessage(trimmed)
    setMessage('')
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col">
      <h1 className="text-2xl font-semibold">AI Learning Mentor</h1>
      <p className="mt-1 text-sm text-slate-500">
        The mentor knows your {assessmentResult?.level} level
        {learningPath?.currentStep ? ` and current focus: ${learningPath.currentStep}` : ''}.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((item) => (
          <button
            key={item}
            type="button"
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50"
            onClick={() => sendMentorMessage(item)}
            disabled={loading === 'chat'}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="card mt-4 flex min-h-[420px] flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto">
          {chatHistory.length === 0 ? (
            <p className="text-sm text-slate-500">Start with a suggested question or type your own.</p>
          ) : (
            chatHistory.map((item, index) => (
              <div
                key={`${item.at}-${index}`}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-6 ${
                  item.role === 'user' ? 'ml-auto bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'
                }`}
              >
                {item.content}
              </div>
            ))
          )}
          {loading === 'chat' ? <p className="text-sm text-slate-500">Mentor is thinking…</p> : null}
          <div ref={endRef} />
        </div>
        <form className="mt-4 flex gap-2" onSubmit={submit}>
          <input
            className="input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about a concept, today’s study plan, or a project…"
          />
          <button type="submit" className="btn-primary shrink-0" disabled={loading === 'chat' || !message.trim()}>
            Ask AI <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  )
}
