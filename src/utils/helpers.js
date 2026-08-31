export function extractJson(text) {
  if (!text || typeof text !== 'string') {
    throw new Error('Empty model response')
  }
  let cleaned = text.trim()
  const fence = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fence) cleaned = fence[1].trim()
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start === -1 || end === -1) {
    throw new Error('JSON parsing failed: no JSON object found in the model response')
  }
  try {
    return JSON.parse(cleaned.slice(start, end + 1))
  } catch (err) {
    throw new Error(`JSON parsing failed: ${err.message}`)
  }
}

export function normalizeQuiz(data) {
  const raw = Array.isArray(data?.questions) ? data.questions : Array.isArray(data) ? data : null
  if (!raw) return null
  const questions = raw.slice(0, 10).map((item, index) => {
    const options = Array.isArray(item.options) ? item.options.slice(0, 4) : []
    if (options.length !== 4 || !item.question) return null
    let correct = item.correctAnswer
    if (typeof correct === 'string') {
      const letter = correct.trim().toUpperCase()
      if (['A', 'B', 'C', 'D'].includes(letter)) {
        correct = letter.charCodeAt(0) - 65
      } else {
        const idx = options.findIndex((o) => String(o).trim() === correct.trim())
        correct = idx >= 0 ? idx : 0
      }
    }
    if (typeof correct !== 'number' || correct < 0 || correct > 3) correct = 0
    return {
      id: item.id || `q-${index + 1}`,
      question: String(item.question),
      options: options.map(String),
      correctAnswer: correct,
      difficulty: item.difficulty || 'intermediate',
      skill: item.skill || 'General',
    }
  })
  if (questions.some((q) => !q)) return null
  if (questions.length !== 10) return null
  return questions
}

export function learnerContextBlock({ profile, analysis, path, completedItems }) {
  const completedTopics = (path?.steps || [])
    .filter((s) => s.status === 'completed' || s.status === 'already_known' || completedItems?.includes(s.id))
    .map((s) => s.topic)

  return [
    `Learner Goal: ${profile?.goal || 'n/a'}`,
    `Domain: ${profile?.domain || 'n/a'}`,
    `Target Role: ${profile?.targetRole || 'n/a'}`,
    `Current Background: ${profile?.background || 'n/a'}`,
    `Weekly Study Hours: ${profile?.weeklyHours || 'n/a'}`,
    `Assessment Score: ${analysis?.score ?? 'n/a'}/10`,
    `Skill Level: ${analysis?.level || 'n/a'}`,
    `Strengths: ${(analysis?.strengths || []).join(', ') || 'n/a'}`,
    `Skill Gaps: ${(analysis?.skillGaps || []).join(', ') || 'n/a'}`,
    `Current Path: ${(path?.steps || []).map((s) => `${s.topic} [${s.status}]`).join(' → ') || 'n/a'}`,
    `Completed Topics: ${completedTopics.join(', ') || 'none'}`,
  ].join('\n')
}
