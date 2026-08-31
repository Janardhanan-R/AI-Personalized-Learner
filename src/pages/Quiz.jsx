import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLearner } from '../context/LearnerContext'
import LoadingScreen from '../components/LoadingScreen'
import ProgressBar from '../components/ProgressBar'
import FreeModelNote from '../components/FreeModelNote'

export default function Quiz() {
  const {
    quizQuestions,
    quizAnswers,
    currentQuizIndex,
    loadQuiz,
    setQuizIndex,
    answerQuestion,
    submitAssessment,
    loading,
    error,
  } = useLearner()
  const requested = useRef(false)

  useEffect(() => {
    if (!quizQuestions.length && !requested.current) {
      requested.current = true
      loadQuiz()
    }
  }, [loadQuiz, quizQuestions.length])

  if (error && !quizQuestions.length && loading !== 'quiz') {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4 text-center">
        <h1 className="text-2xl font-semibold">Could not generate the assessment</h1>
        <p className="mt-3 text-sm text-red-700">{error}</p>
        <button
          type="button"
          className="btn-primary mx-auto mt-6"
          onClick={() => {
            requested.current = false
            loadQuiz()
          }}
        >
          Try again
        </button>
      </div>
    )
  }

  if (loading === 'analysis') {
    return (
      <LoadingScreen
        title="Analyzing your answers"
        subtitle="OpenRouter is scoring your assessment and identifying skill gaps."
      />
    )
  }

  if (loading === 'quiz' || !quizQuestions.length) {
    return (
      <LoadingScreen
        title="Preparing your skill assessment"
        subtitle="We are generating 10 questions based on your domain, goal, and background."
      />
    )
  }

  const index = currentQuizIndex
  const question = quizQuestions[index]
  const selected = quizAnswers[index]
  const progress = Math.round(((index + 1) / quizQuestions.length) * 100)
  const isLast = index === quizQuestions.length - 1
  const canContinue = selected !== null && selected !== undefined

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Skill Assessment</p>
      <div className="mt-2">
        <FreeModelNote />
      </div>
      <h1 className="mt-3 text-3xl font-semibold text-slate-900">Quick Skill Assessment</h1>
      <p className="mt-2 text-slate-600">
        Answer these 10 questions so we can understand your current level and personalize your learning path.
      </p>

      <div className="mt-6">
        <ProgressBar value={progress} />
        <p className="mt-2 text-sm text-slate-500">Question {index + 1} of {quizQuestions.length} · {progress}%</p>
      </div>

      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

      <div className="card mt-6">
        <p className="text-xs uppercase tracking-wide text-slate-500">{question.skill} · {question.difficulty}</p>
        <h2 className="mt-2 text-lg font-medium text-slate-900">{question.question}</h2>
        <div className="mt-5 space-y-2">
          {question.options.map((option, optionIndex) => (
            <label
              key={option}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 text-sm ${
                selected === optionIndex ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                className="mt-0.5"
                name={`q-${question.id}`}
                checked={selected === optionIndex}
                onChange={() => answerQuestion(index, optionIndex)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          className="btn-secondary"
          disabled={index === 0}
          onClick={() => setQuizIndex(index - 1)}
        >
          <ArrowLeft size={16} /> Previous
        </button>
        {isLast ? (
          <button
            type="button"
            className="btn-primary"
            disabled={!canContinue || loading === 'analysis'}
            onClick={submitAssessment}
          >
            Submit Assessment
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary"
            disabled={!canContinue}
            onClick={() => setQuizIndex(index + 1)}
          >
            Next <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  )
}
