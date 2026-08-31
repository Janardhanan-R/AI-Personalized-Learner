import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { VIEWS } from '../data/constants'
import {
  adaptLearningPath,
  analyzeAssessment,
  chatWithMentor,
  explainRecommendation,
  generateLearningPath,
  generateQuiz,
  generateRecommendations,
} from '../services/openrouter'
import { formatOpenRouterError } from '../utils/aiError'
import { clearState, initialState, loadState, saveState } from '../services/storage'

const LearnerContext = createContext(null)

function deriveSkillProgress(analysis, path) {
  const progress = {}
  for (const skill of analysis?.skills || []) {
    progress[skill.skill] = skill.percent
  }
  for (const step of path?.steps || []) {
    if (step.status === 'completed' || step.status === 'already_known') {
      for (const skill of step.skills || []) {
        progress[skill] = Math.min(100, Math.max(progress[skill] || 0, step.status === 'already_known' ? 80 : 70))
      }
    }
  }
  return progress
}

function withNextAction(path) {
  if (!path) return path
  const current = path.steps.find((s) => s.status === 'in_progress') ||
    path.steps.find((s) => s.status !== 'completed' && s.status !== 'already_known')
  return {
    ...path,
    nextAction: current ? (current.status === 'in_progress' ? `Complete ${current.topic}` : `Start ${current.topic}`) : 'Review your capstone',
    currentStep: current?.topic || 'All milestones complete',
  }
}

export function LearnerProvider({ children }) {
  const [state, setState] = useState(() => loadState() || initialState)
  const [loading, setLoading] = useState(null)
  const [error, setError] = useState('')

  const allowFallback = true

  useEffect(() => {
    saveState(state)
  }, [state])

  const saveProfile = useCallback((learnerProfile) => {
    setState((prev) => ({
      ...prev,
      learnerProfile,
      view: VIEWS.QUIZ,
      quizQuestions: [],
      quizAnswers: [],
      currentQuizIndex: 0,
      assessmentResult: null,
    }))
  }, [])

  const loadQuiz = useCallback(async () => {
    setError('')
    setLoading('quiz')
    try {
      const { questions } = await generateQuiz(state.learnerProfile, { allowFallback })
      setState((prev) => ({
        ...prev,
        quizQuestions: questions,
        quizAnswers: Array(questions.length).fill(null),
        currentQuizIndex: 0,
      }))
    } catch (err) {
      setError(formatOpenRouterError(err))
    } finally {
      setLoading(null)
    }
  }, [allowFallback, state.learnerProfile])

  const setQuizIndex = useCallback((index) => {
    setState((prev) => ({ ...prev, currentQuizIndex: index }))
  }, [])

  const answerQuestion = useCallback((questionIndex, optionIndex) => {
    setState((prev) => {
      const quizAnswers = [...prev.quizAnswers]
      quizAnswers[questionIndex] = optionIndex
      return { ...prev, quizAnswers }
    })
  }, [])

  const submitAssessment = useCallback(async () => {
    setError('')
    setLoading('analysis')
    try {
      const { result } = await analyzeAssessment({
        profile: state.learnerProfile,
        questions: state.quizQuestions,
        answers: state.quizAnswers,
        allowFallback,
      })
      setState((prev) => ({
        ...prev,
        assessmentResult: result,
        skillProgress: deriveSkillProgress(result, prev.learningPath),
        view: VIEWS.RESULT,
      }))
    } catch (err) {
      setError(formatOpenRouterError(err))
    } finally {
      setLoading(null)
    }
  }, [allowFallback, state.learnerProfile, state.quizAnswers, state.quizQuestions])

  const generatePathAndRecommendations = useCallback(async () => {
    setError('')
    setLoading('path')
    try {
      const profile = state.learnerProfile
      const analysis = state.assessmentResult
      const [pathResult, recResult] = await Promise.all([
        generateLearningPath({ profile, analysis, allowFallback }),
        generateRecommendations({
          profile,
          analysis,
          questions: state.quizQuestions,
          answers: state.quizAnswers,
          allowFallback,
        }),
      ])
      const learningPath = withNextAction(pathResult.path)
      setState((prev) => ({
        ...prev,
        learningPath,
        recommendations: recResult.recommendations,
        skillProgress: deriveSkillProgress(analysis, learningPath),
        completedItems: learningPath.steps.filter((s) => s.status === 'already_known').map((s) => s.id),
        view: VIEWS.RESOURCES,
        resourceFocus: null,
        adaptation: null,
      }))
    } catch (err) {
      setError(formatOpenRouterError(err))
    } finally {
      setLoading(null)
    }
  }, [allowFallback, state.assessmentResult, state.learnerProfile, state.quizAnswers, state.quizQuestions])

  const setView = useCallback((view) => {
    setState((prev) => ({
      ...prev,
      view,
      resourceFocus: view === VIEWS.RESOURCES ? null : prev.resourceFocus,
    }))
  }, [])

  const startLearning = useCallback((stepId) => {
    setState((prev) => {
      const step = prev.learningPath?.steps?.find((s) => s.id === stepId)
      const steps = prev.learningPath.steps.map((s) => {
        if (s.id === stepId && s.status !== 'completed' && s.status !== 'already_known') {
          return { ...s, status: 'in_progress' }
        }
        return s
      })
      return {
        ...prev,
        learningPath: withNextAction({ ...prev.learningPath, steps }),
        resourceFocus: {
          stepId,
          topic: step?.topic || '',
        },
        view: VIEWS.RESOURCES,
      }
    })
  }, [])

  const markComplete = useCallback((stepId) => {
    setState((prev) => {
      const steps = prev.learningPath.steps.map((s) => (s.id === stepId ? { ...s, status: 'completed' } : s))
      const completedItems = [...new Set([...prev.completedItems, stepId])]
      const learningPath = withNextAction({ ...prev.learningPath, steps })
      return {
        ...prev,
        learningPath,
        completedItems,
        skillProgress: deriveSkillProgress(prev.assessmentResult, learningPath),
      }
    })
  }, [])

  const submitFeedback = useCallback(async ({ stepId, difficulty, struggle }) => {
    const step = state.learningPath.steps.find((s) => s.id === stepId)
    setLoading('adapt')
    try {
      const { adaptation, path } = await adaptLearningPath({
        profile: state.learnerProfile,
        analysis: state.assessmentResult,
        path: state.learningPath,
        difficulty,
        struggle,
        completedTopic: step?.topic,
        allowFallback,
      })
      setState((prev) => ({
        ...prev,
        learningPath: withNextAction(path),
        feedback: [...prev.feedback, { stepId, difficulty, struggle, at: Date.now() }],
        adaptation,
        skillProgress: deriveSkillProgress(prev.assessmentResult, path),
      }))
      return adaptation
    } catch (err) {
      setError(formatOpenRouterError(err))
      throw err
    } finally {
      setLoading(null)
    }
  }, [allowFallback, state.assessmentResult, state.learnerProfile, state.learningPath])

  const explainWhy = useCallback(async (recommendation) => {
    const cacheKey = recommendation.url || recommendation.title
    if (state.explanationCache[cacheKey]) {
      return state.explanationCache[cacheKey]
    }
    setLoading('explain')
    try {
      const { explanation } = await explainRecommendation({
        recommendation,
        profile: state.learnerProfile,
        analysis: state.assessmentResult,
        allowFallback,
      })
      setState((prev) => ({
        ...prev,
        explanationCache: { ...prev.explanationCache, [cacheKey]: explanation },
      }))
      return explanation
    } catch (err) {
      const message = formatOpenRouterError(err)
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(null)
    }
  }, [allowFallback, state.assessmentResult, state.explanationCache, state.learnerProfile])

  const sendMentorMessage = useCallback(async (message) => {
    const userMessage = { role: 'user', content: message, at: Date.now() }
    setState((prev) => ({ ...prev, chatHistory: [...prev.chatHistory, userMessage] }))
    setLoading('chat')
    try {
      const { reply } = await chatWithMentor({
        message,
        history: [...state.chatHistory, userMessage],
        profile: state.learnerProfile,
        analysis: state.assessmentResult,
        path: state.learningPath,
        completedItems: state.completedItems,
        allowFallback,
      })
      const assistantMessage = { role: 'assistant', content: reply, at: Date.now() }
      setState((prev) => ({ ...prev, chatHistory: [...prev.chatHistory, assistantMessage] }))
    } catch (err) {
      const messageText = formatOpenRouterError(err)
      setError(messageText)
      setState((prev) => ({
        ...prev,
        chatHistory: [
          ...prev.chatHistory,
          { role: 'assistant', content: messageText, at: Date.now(), error: true },
        ],
      }))
    } finally {
      setLoading(null)
    }
  }, [
    allowFallback,
    state.assessmentResult,
    state.chatHistory,
    state.completedItems,
    state.learnerProfile,
    state.learningPath,
  ])

  const regeneratePath = useCallback(async () => {
    await generatePathAndRecommendations()
  }, [generatePathAndRecommendations])

  const resetAll = useCallback(() => {
    const enabled = state.demoModeEnabled
    clearState()
    setState({ ...initialState, demoModeEnabled: enabled })
    setError('')
    setLoading(null)
  }, [state.demoModeEnabled])

  const stage = useMemo(() => {
    if (!state.learnerProfile) return VIEWS.ONBOARDING
    if (!state.assessmentResult) return VIEWS.QUIZ
    if (!state.learningPath) return VIEWS.RESULT
    return 'app'
  }, [state.assessmentResult, state.learnerProfile, state.learningPath])

  const stats = useMemo(() => {
    const steps = state.learningPath?.steps || []
    const completed = steps.filter((s) => s.status === 'completed' || s.status === 'already_known').length
    const overall = steps.length ? Math.round((completed / steps.length) * 100) : 0
    const projectsCompleted = steps.filter((s) => s.status === 'completed').length
    const coursesCompleted = (state.recommendations || []).filter((r) =>
      steps.some((s) => (s.resources || []).some((res) => res.url === r.url) && (s.status === 'completed' || s.status === 'already_known')),
    ).length
    return {
      overall,
      completed,
      total: steps.length,
      projectsCompleted,
      coursesCompleted,
      milestonesCompleted: completed,
    }
  }, [state.learningPath, state.recommendations])

  const value = {
    ...state,
    stage,
    loading,
    error,
    stats,
    saveProfile,
    loadQuiz,
    setQuizIndex,
    answerQuestion,
    submitAssessment,
    generatePathAndRecommendations,
    setView,
    startLearning,
    markComplete,
    submitFeedback,
    explainWhy,
    sendMentorMessage,
    regeneratePath,
    resetAll,
  }

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>
}

export function useLearner() {
  const ctx = useContext(LearnerContext)
  if (!ctx) throw new Error('useLearner must be used within LearnerProvider')
  return ctx
}
