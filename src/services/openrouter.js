import {
  applyFallbackAdaptation,
  fallbackAnalysis,
  getFallbackChatReply,
  getFallbackExplanation,
  getFallbackPath,
  getFallbackQuiz,
  getFallbackRecommendations,
} from '../data/fallbacks'
import { resolveResource } from '../data/resources'
import { extractJson, learnerContextBlock, normalizeQuiz } from '../utils/helpers'
import { formatOpenRouterError } from '../utils/aiError'

const OPENROUTER_PROXY = '/api/openrouter'
const DEFAULT_MODEL = 'openrouter/free'
const TIMEOUT_MS = 90000

function getModel() {
  const fromEnv = String(import.meta.env.VITE_OPENROUTER_MODEL || '').trim()
  return fromEnv || DEFAULT_MODEL
}

function systemJson(task) {
  return `You are an expert learning-path designer and educator. ${task}
Return ONLY valid JSON. Do not return markdown. Do not invent URLs. Prefer well-known official course/resource URLs from freeCodeCamp, Coursera, edX, Kaggle, MIT OpenCourseWare, Google, Microsoft Learn, official docs, and official course pages. If you are not confident a URL is real, omit the url field.`
}

async function chatCompletion(messages, { json = false, timeout = TIMEOUT_MS } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(OPENROUTER_PROXY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: getModel(),
        temperature: 0.4,
        messages,
        ...(json ? { response_format: { type: 'json_object' } } : {}),
      }),
      signal: controller.signal,
    })

    const payload = await response.json().catch(() => ({}))
    if (!response.ok) {
      const apiMessage =
        payload?.error?.message ||
        payload?.message ||
        (typeof payload === 'string' ? payload : '') ||
        `HTTP ${response.status}`
      const error = new Error(apiMessage)
      error.status = response.status
      error.details = [payload?.error?.code, payload?.error?.type, payload?.error?.metadata?.raw]
        .filter(Boolean)
        .map(String)
        .join(' ')
      throw error
    }
    const content = payload?.choices?.[0]?.message?.content
    if (!content) throw new Error('Empty OpenRouter response')
    return content
  } finally {
    clearTimeout(timer)
  }
}

async function requestJson(messages) {
  const content = await chatCompletion(messages, { json: true })
  return extractJson(content)
}

export async function fetchAiStatus() {
  const response = await fetch(OPENROUTER_PROXY)
  const data = await response.json().catch(() => ({}))
  return {
    configured: Boolean(data.configured),
    model: data.model || getModel(),
  }
}

export async function testOpenRouterConnection() {
  const content = await chatCompletion(
    [{ role: 'user', content: 'Reply with exactly: OpenRouter connection successful.' }],
    { json: false, timeout: 20000 },
  )
  return content.trim()
}

function failOrFallback(allowFallback, fallbackValue, err) {
  const error = formatOpenRouterError(err)
  if (allowFallback) return { ...fallbackValue, demoMode: true, error }
  const wrapped = new Error(error)
  wrapped.status = err?.status
  wrapped.details = err?.details
  throw wrapped
}

function hydrateRecommendations(items, domain) {
  if (!Array.isArray(items)) return []
  return items.slice(0, 8).map((item) => resolveResource(item, domain))
}

function hydratePath(path, profile, analysis) {
  if (!path || !Array.isArray(path.steps) || path.steps.length < 4) {
    throw new Error('Learning path JSON was incomplete')
  }

  const steps = path.steps.map((item, index) => {
    const resources = (item.resources || []).map((resource) => {
      if (typeof resource === 'string') {
        return resolveResource({ title: resource }, profile.domain)
      }
      return resolveResource(resource, profile.domain)
    })
    const skillScore = analysis.skills?.find((s) =>
      (item.skills || []).some((skill) => s.skill.toLowerCase() === String(skill).toLowerCase()),
    )
    const alreadyKnown = (skillScore?.percent ?? 0) >= 70
    return {
      id: item.id || `step-${index + 1}`,
      topic: item.topic || `Step ${index + 1}`,
      description: item.description || '',
      duration: item.duration || '2 weeks',
      prerequisites: item.prerequisites || [],
      skills: item.skills || [],
      resources: resources.length
        ? resources
        : [resolveResource({ title: item.topic, skill: (item.skills || [])[0] }, profile.domain)],
      project: item.project || 'Complete a small applied project for this topic.',
      assessment: item.assessment || 'Short checkpoint assessment',
      milestone: item.milestone || `Finish ${item.topic}`,
      status: alreadyKnown ? 'already_known' : item.status || 'upcoming',
    }
  })

  return {
    goal: path.goal || profile.targetRole || profile.goal,
    estimatedDuration: path.estimatedDuration || '5–6 months',
    weeklyCommitment: path.weeklyCommitment || profile.weeklyHours,
    steps,
    nextAction:
      path.nextAction ||
      steps.find((s) => s.status !== 'already_known' && s.status !== 'completed')?.topic ||
      'Review your progress',
  }
}

export async function generateQuiz(profile, { allowFallback = false } = {}) {
  try {
    const data = await requestJson([
      { role: 'system', content: systemJson('Create a 10-question multiple-choice skill assessment.') },
      {
        role: 'user',
        content: `Create exactly 10 multiple-choice questions for this learner.
${learnerContextBlock({ profile })}

Rules:
- Difficulty must range from beginner to advanced.
- Questions must be specific to Domain: ${profile.domain} and Target Role: ${profile.targetRole}.
- Each question has exactly 4 options and one correct answer.
- correctAnswer is a 0-based index.

Return JSON:
{
  "questions": [
    {
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "correctAnswer": 0,
      "difficulty": "beginner",
      "skill": "Python"
    }
  ]
}`,
      },
    ])
    const questions = normalizeQuiz(data)
    if (!questions) throw new Error('JSON parsing failed: expected exactly 10 valid questions')
    return { questions, demoMode: false }
  } catch (err) {
    return failOrFallback(allowFallback, { questions: getFallbackQuiz(profile.domain) }, err)
  }
}

export async function analyzeAssessment({ profile, questions, answers, allowFallback = false }) {
  const local = fallbackAnalysis(questions, answers)
  try {
    const answerLines = questions
      .map((q, i) => {
        const chosen = answers[i]
        const chosenText = typeof chosen === 'number' ? q.options[chosen] : 'skipped'
        const correct = q.options[q.correctAnswer]
        return `Q${i + 1} (${q.skill}): ${q.question}\nChosen: ${chosenText}\nCorrect: ${correct}\nResult: ${chosen === q.correctAnswer ? 'correct' : 'incorrect'}`
      })
      .join('\n\n')

    const data = await requestJson([
      { role: 'system', content: systemJson('Analyze a skill assessment and identify strengths and skill gaps.') },
      {
        role: 'user',
        content: `${learnerContextBlock({ profile })}
Score: ${local.score}/10
Estimated local level: ${local.level}

Answers:
${answerLines}

Return JSON:
{
  "score": ${local.score},
  "total": 10,
  "level": "Beginner|Intermediate|Advanced|Strong/Advanced",
  "skills": [{"skill":"Python","percent":80}],
  "strengths": ["..."],
  "skillGaps": ["..."],
  "summary": "2-3 sentence analysis"
}

Use the provided score. Level should follow 0-3 Beginner, 4-6 Intermediate, 7-8 Advanced, 9-10 Strong/Advanced unless you have a strong reason to keep that band.`,
      },
    ])

    const skills = Array.isArray(data.skills) && data.skills.length ? data.skills : local.skills
    return {
      result: {
        score: local.score,
        total: 10,
        level: data.level || local.level,
        skills,
        strengths: Array.isArray(data.strengths) && data.strengths.length ? data.strengths : local.strengths,
        skillGaps: Array.isArray(data.skillGaps) && data.skillGaps.length ? data.skillGaps : local.skillGaps,
        summary: data.summary || local.summary,
      },
      demoMode: false,
    }
  } catch (err) {
    return failOrFallback(allowFallback, { result: local }, err)
  }
}

export async function generateRecommendations({ profile, analysis, questions, answers, allowFallback = false }) {
  try {
    const data = await requestJson([
      { role: 'system', content: systemJson('Recommend real learning resources. Never invent URLs.') },
      {
        role: 'user',
        content: `${learnerContextBlock({ profile, analysis })}
Quiz score: ${analysis.score}/10
Do not invent URLs. Prefer known official course/resource URLs.

Return JSON:
{
  "recommendations": [
    {
      "title": "...",
      "skill": "...",
      "level": "Beginner",
      "duration": "4 weeks",
      "description": "...",
      "why": "Why this is recommended for this learner",
      "url": "https://..."
    }
  ]
}

Provide 5 to 7 recommendations.`,
      },
    ])
    const items = hydrateRecommendations(data.recommendations, profile.domain)
    if (items.length < 3) throw new Error('Too few recommendations')
    return { recommendations: items, demoMode: false }
  } catch (err) {
    return failOrFallback(
      allowFallback,
      { recommendations: getFallbackRecommendations(profile, analysis) },
      err,
    )
  }
}

export async function generateLearningPath({ profile, analysis, allowFallback = false }) {
  try {
    const data = await requestJson([
      { role: 'system', content: systemJson('Generate a prerequisite-aware personalized learning path.') },
      {
        role: 'user',
        content: `${learnerContextBlock({ profile, analysis })}

Generate a structured learning path with prerequisite relationships (later steps depend on earlier ones).
If the learner already knows a skill from the assessment, mark that step status as "already_known".

Return JSON:
{
  "goal": "...",
  "estimatedDuration": "5–6 Months",
  "weeklyCommitment": "${profile.weeklyHours}",
  "nextAction": "...",
  "steps": [
    {
      "id": "python",
      "topic": "Python Foundations",
      "description": "...",
      "duration": "3 weeks",
      "prerequisites": [],
      "skills": ["Python"],
      "resources": [{"title":"...","url":"https://...","skill":"Python"}],
      "project": "...",
      "assessment": "...",
      "milestone": "...",
      "status": "upcoming"
    }
  ]
}

Include 6 to 8 steps. Do not invent URLs.`,
      },
    ])
    return { path: hydratePath(data, profile, analysis), demoMode: false }
  } catch (err) {
    return failOrFallback(allowFallback, { path: getFallbackPath(profile, analysis) }, err)
  }
}

export async function explainRecommendation({ recommendation, profile, analysis, allowFallback = false }) {
  try {
    const data = await requestJson([
      { role: 'system', content: systemJson('Explain why a resource was recommended.') },
      {
        role: 'user',
        content: `${learnerContextBlock({ profile, analysis })}
Resource: ${JSON.stringify(recommendation)}

Return JSON: { "explanation": "120-180 words, specific to this learner" }`,
      },
    ])
    if (!data.explanation) throw new Error('No explanation')
    return { explanation: data.explanation, demoMode: false }
  } catch (err) {
    return failOrFallback(
      allowFallback,
      { explanation: getFallbackExplanation(recommendation, profile, analysis).explanation },
      err,
    )
  }
}

export async function chatWithMentor({ message, history, profile, analysis, path, completedItems, allowFallback = false }) {
  try {
    const content = await chatCompletion(
      [
        {
          role: 'system',
          content: `You are a personal learning mentor. Be concise, practical, and educational.
Use this learner context:
${learnerContextBlock({ profile, analysis, path, completedItems })}
Keep answers under 180 words unless a worked example is needed.`,
        },
        ...(history || []).slice(-8).map((item) => ({
          role: item.role === 'assistant' ? 'assistant' : 'user',
          content: item.content,
        })),
        { role: 'user', content: message },
      ],
      { json: false },
    )
    return { reply: content.trim(), demoMode: false }
  } catch (err) {
    return failOrFallback(
      allowFallback,
      { reply: getFallbackChatReply(message, profile, analysis, path) },
      err,
    )
  }
}

export async function adaptLearningPath({ profile, analysis, path, difficulty, struggle, completedTopic, allowFallback = false }) {
  try {
    const data = await requestJson([
      { role: 'system', content: systemJson('Adapt a learning roadmap based on learner feedback.') },
      {
        role: 'user',
        content: `${learnerContextBlock({ profile, analysis, path })}
The learner just completed: ${completedTopic}
Difficulty: ${difficulty}
Struggle notes: ${struggle || 'none'}

Decide whether the roadmap should be: unchanged, accelerated, slowed down, supplemented with prerequisite material, given additional practice, or given a different resource.

Return JSON:
{
  "action": "unchanged|accelerate|slow_down|supplement|practice|different_resource",
  "reason": "...",
  "addedTopic": "optional topic name",
  "insertBefore": "optional existing topic",
  "newStep": {
    "topic": "...",
    "description": "...",
    "duration": "1-2 weeks",
    "prerequisites": [],
    "skills": [],
    "resources": [{"title":"...","url":"https://..."}],
    "project": "...",
    "assessment": "...",
    "milestone": "..."
  }
}

If unchanged, omit newStep. Do not invent URLs.`,
      },
    ])

    const action = data.action || 'unchanged'
    if (action === 'unchanged' || !data.newStep) {
      return {
        adaptation: {
          action,
          title: 'Learning Path Unchanged',
          reason: data.reason || 'Your current path still fits.',
          added: [],
        },
        path,
        demoMode: false,
      }
    }

    const insertBefore = data.insertBefore
    const idx = path.steps.findIndex(
      (s) => s.topic === insertBefore || s.id === insertBefore,
    )
    const insertAt = idx >= 0 ? idx : path.steps.findIndex((s) => s.status !== 'completed' && s.status !== 'already_known')
    const newStep = {
      id: `adapted-${Date.now()}`,
      topic: data.newStep.topic || data.addedTopic || 'Additional practice',
      description: data.newStep.description || '',
      duration: data.newStep.duration || '1–2 weeks',
      prerequisites: data.newStep.prerequisites || [],
      skills: data.newStep.skills || [],
      resources: (data.newStep.resources || []).map((r) => resolveResource(r, profile.domain)),
      project: data.newStep.project || 'Complete extra practice for this topic.',
      assessment: data.newStep.assessment || 'Short checkpoint',
      milestone: data.newStep.milestone || 'Ready for the next step',
      status: 'upcoming',
      adapted: true,
    }
    const steps = [...path.steps]
    steps.splice(insertAt < 0 ? steps.length : insertAt, 0, newStep)

    return {
      adaptation: {
        action,
        title: 'Learning Path Updated',
        reason: data.reason || 'We adjusted your path based on your feedback.',
        added: [newStep.topic],
        insertBefore: insertAt >= 0 ? path.steps[insertAt]?.topic : null,
      },
      path: { ...path, steps },
      demoMode: false,
    }
  } catch (err) {
    const fallback = applyFallbackAdaptation(path, { difficulty, struggle, completedTopic })
    return failOrFallback(
      allowFallback,
      {
        adaptation: {
          action: fallback.action,
          title: fallback.title,
          reason: fallback.reason,
          added: fallback.added,
          insertBefore: fallback.insertBefore,
        },
        path: fallback.path,
      },
      err,
    )
  }
}
