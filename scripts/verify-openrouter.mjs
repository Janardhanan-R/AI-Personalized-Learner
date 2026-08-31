import { loadEnv } from 'vite'
import { resolveOpenRouterConfig } from './openrouter-env.mjs'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const DEFAULT_MODEL = 'openai/gpt-4o-mini'

function resolveKey() {
  const env = loadEnv('development', process.cwd(), '')
  const fromHelper = resolveOpenRouterConfig({ cwd: process.cwd(), mode: 'development' })
  const apiKey = fromHelper.apiKey
  const placeholder = !apiKey
  return {
    apiKey: placeholder ? '' : apiKey,
    model: fromHelper.model || env.VITE_OPENROUTER_MODEL || DEFAULT_MODEL,
  }
}

async function chat(messages, { json = true } = {}) {
  const { apiKey, model } = resolveKey()
  if (!apiKey) {
    throw new Error('OpenRouter API key is not configured')
  }
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:5173',
      'X-Title': 'AI Personalized Learning Path Recommender',
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages,
      ...(json ? { response_format: { type: 'json_object' } } : {}),
    }),
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload?.error?.message || `HTTP ${response.status}`)
  }
  const content = payload?.choices?.[0]?.message?.content
  if (!content) throw new Error('Empty response')
  return content
}

const profile = {
  goal: 'Become an AI/ML Engineer',
  domain: 'Machine Learning',
  targetRole: 'AI/ML Engineer',
  background: 'Basic Python',
  weeklyHours: '8–12 hours',
}

async function run() {
  const { apiKey, model } = resolveKey()
  console.log('key_configured', Boolean(apiKey))
  console.log('model', model)
  if (!apiKey) {
    process.exitCode = 1
    return
  }

  const checks = []

  try {
    const quiz = await chat([
      { role: 'system', content: 'Return JSON only.' },
      { role: 'user', content: `Create 10 MCQ questions for ${profile.domain}. JSON: {"questions":[{"question":"...","options":["a","b","c","d"],"correctAnswer":0,"difficulty":"beginner","skill":"Python"}]}` },
    ])
    const parsed = JSON.parse(quiz.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['quiz', Array.isArray(parsed.questions) && parsed.questions.length === 10])
  } catch (err) {
    checks.push(['quiz', false, err.message])
  }

  try {
    const analysis = await chat([
      { role: 'system', content: 'Return JSON only.' },
      { role: 'user', content: `Analyze score 6/10 for ${profile.targetRole}. JSON: {"level":"Intermediate","strengths":["Python"],"skillGaps":["Statistics"],"summary":"..."}` },
    ])
    const parsed = JSON.parse(analysis.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['analysis', Boolean(parsed.level && parsed.summary)])
  } catch (err) {
    checks.push(['analysis', false, err.message])
  }

  try {
    const path = await chat([
      { role: 'system', content: 'Return JSON only.' },
      { role: 'user', content: `Learning path for ${profile.targetRole}. JSON: {"steps":[{"topic":"Python","prerequisites":[]}]}` },
    ])
    const parsed = JSON.parse(path.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['learning_path', Array.isArray(parsed.steps) && parsed.steps.length >= 4])
  } catch (err) {
    checks.push(['learning_path', false, err.message])
  }

  try {
    const recs = await chat([
      { role: 'system', content: 'Return JSON only. Do not invent URLs.' },
      { role: 'user', content: `Recommend 3 resources for ${profile.domain}. JSON: {"recommendations":[{"title":"...","url":"https://..."}]}` },
    ])
    const parsed = JSON.parse(recs.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['recommendations', Array.isArray(parsed.recommendations) && parsed.recommendations.length >= 3])
  } catch (err) {
    checks.push(['recommendations', false, err.message])
  }

  try {
    const why = await chat([
      { role: 'system', content: 'Return JSON only.' },
      { role: 'user', content: 'Explain why Python docs are recommended. JSON: {"explanation":"..."}' },
    ])
    const parsed = JSON.parse(why.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['why_this', Boolean(parsed.explanation)])
  } catch (err) {
    checks.push(['why_this', false, err.message])
  }

  try {
    const reply = await chat(
      [
        { role: 'system', content: 'You are a concise learning mentor.' },
        { role: 'user', content: 'What should I study today if I am a beginner in machine learning?' },
      ],
      { json: false },
    )
    checks.push(['mentor', typeof reply === 'string' && reply.length > 20])
  } catch (err) {
    checks.push(['mentor', false, err.message])
  }

  try {
    const adapt = await chat([
      { role: 'system', content: 'Return JSON only.' },
      { role: 'user', content: 'Learner found Statistics difficult. JSON: {"action":"supplement","reason":"...","newStep":{"topic":"Probability Basics"}}' },
    ])
    const parsed = JSON.parse(adapt.replace(/```json|```/g, '').trim().match(/\{[\s\S]*\}/)[0])
    checks.push(['adaptive', Boolean(parsed.action && parsed.reason)])
  } catch (err) {
    checks.push(['adaptive', false, err.message])
  }

  let failed = 0
  for (const [name, ok, error] of checks) {
    console.log(name, ok ? 'ok' : 'fail', ok ? '' : error || '')
    if (!ok) failed += 1
  }
  process.exitCode = failed ? 1 : 0
}

run()
