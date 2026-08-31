const STORAGE_KEY = 'ai-learning-path-data'

export const initialState = {
  learnerProfile: null,
  quizQuestions: [],
  quizAnswers: [],
  currentQuizIndex: 0,
  assessmentResult: null,
  learningPath: null,
  recommendations: [],
  completedItems: [],
  skillProgress: {},
  feedback: [],
  chatHistory: [],
  demoModeEnabled: false,
  view: 'onboarding',
  adaptation: null,
  explanationCache: {},
  resourceFocus: null,
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    const { demoMode: _legacyDemo, ...rest } = parsed
    return {
      ...initialState,
      ...rest,
      demoModeEnabled: Boolean(parsed.demoModeEnabled),
    }
  } catch {
    return null
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota / private-mode errors; the in-memory state still works.
  }
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY)
}
