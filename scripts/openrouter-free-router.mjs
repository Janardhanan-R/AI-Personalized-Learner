const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODELS_URL = 'https://openrouter.ai/api/v1/models'
export const FREE_ROUTER_MODEL = 'openrouter/free'
const MAX_ATTEMPTS = 6
const ATTEMPT_TIMEOUT_MS = 25000
const MODELS_CACHE_MS = 5 * 60 * 1000

let modelsCache = { at: 0, ids: [], byId: {} }

function asNumber(value) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

export function resolveFreePreferredModel(configured) {
  const value = typeof configured === 'string' ? configured.trim() : ''
  if (!value) return FREE_ROUTER_MODEL
  if (value === FREE_ROUTER_MODEL || /:free$/i.test(value)) return value
  return FREE_ROUTER_MODEL
}

function isVerifiedFreeModel(model) {
  const id = String(model?.id || '')
  if (!id || id === 'openrouter/auto') return false
  if (id === FREE_ROUTER_MODEL || /:free$/i.test(id)) return true
  const pricing = model.pricing || {}
  const paid =
    asNumber(pricing.prompt) > 0 ||
    asNumber(pricing.completion) > 0 ||
    asNumber(pricing.request) > 0
  return !paid
}

function isTextCapable(model) {
  const architecture = model.architecture || {}
  const modality = String(architecture.modality || '').toLowerCase()
  const inputs = architecture.input_modalities || []
  if (inputs.length) return inputs.includes('text')
  if (!modality) return true
  return modality.includes('text')
}

function isInstructionModel(model) {
  const id = String(model?.id || '').toLowerCase()
  return !/safety|moderation|guard|classifier|embed|rerank|whisper|tts/.test(id)
}

function isCatalogFree(id) {
  if (!id || id === 'openrouter/auto') return false
  if (id === FREE_ROUTER_MODEL || /:free$/i.test(id)) return true
  const model = modelsCache.byId[id]
  return Boolean(model && isVerifiedFreeModel(model))
}

function supportsStructuredOutput(model) {
  const params = model.supported_parameters || []
  return params.includes('response_format') || params.includes('structured_outputs')
}

function shouldFailover(status, bodyText) {
  if ([404, 408, 409, 429, 502, 503, 504].includes(status)) return true
  const text = String(bodyText || '').toLowerCase()
  return /no endpoints|unavailable|overloaded|capacity|rate.?limit|model not (found|available)|temporarily|try again|provider.*error|not available|no longer/.test(
    text,
  )
}

function shouldRetryWithoutJson(status, bodyText) {
  const text = String(bodyText || '').toLowerCase()
  return (
    status === 400 ||
    /response_format|json_object|structured|unsupported/.test(text)
  )
}

function openRouterHeaders(apiKey, referer) {
  return {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': referer || 'http://localhost:5173',
    'X-Title': 'AI Personalized Learning Path Recommender',
  }
}

async function fetchFreeModelIds(apiKey, { wantJson = false, referer } = {}) {
  if (Date.now() - modelsCache.at < MODELS_CACHE_MS && modelsCache.ids.length) {
    return modelsCache.ids
  }
  try {
    const response = await fetch(MODELS_URL, { headers: openRouterHeaders(apiKey, referer) })
    const payload = await response.json().catch(() => ({}))
    const models = Array.isArray(payload?.data) ? payload.data : []
    const ranked = models
      .filter(isVerifiedFreeModel)
      .filter(isTextCapable)
      .filter(isInstructionModel)
      .filter((model) => model.id !== FREE_ROUTER_MODEL)
      .sort((a, b) => {
        if (wantJson) {
          const diff = Number(supportsStructuredOutput(b)) - Number(supportsStructuredOutput(a))
          if (diff) return diff
        }
        return (b.context_length || 0) - (a.context_length || 0)
      })
      .map((model) => model.id)
    const byId = {}
    for (const model of models) byId[model.id] = model
    modelsCache = { at: Date.now(), ids: ranked, byId }
    return ranked
  } catch {
    return modelsCache.ids
  }
}

function usedModelId(text, fallback) {
  try {
    const parsed = JSON.parse(text)
    return parsed?.model || fallback
  } catch {
    return fallback
  }
}

async function postChat(apiKey, referer, body) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS)
  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: openRouterHeaders(apiKey, referer),
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    const text = await response.text()
    return { status: response.status, text }
  } finally {
    clearTimeout(timer)
  }
}

export async function completeWithFreeFailover({ apiKey, preferredModel, body, referer }) {
  const first = resolveFreePreferredModel(preferredModel)
  const queue = [first]
  const tried = new Set()
  const wantJson = Boolean(body?.response_format)
  let lastStatus = 502
  let lastText = JSON.stringify({ error: { message: 'No free OpenRouter models available' } })
  let alternativesLoaded = false

  async function enqueueAlternatives() {
    if (alternativesLoaded) return
    alternativesLoaded = true
    const ids = await fetchFreeModelIds(apiKey, { wantJson, referer })
    for (const id of ids) {
      if (!tried.has(id) && !queue.includes(id)) queue.push(id)
    }
  }

  while (queue.length && tried.size < MAX_ATTEMPTS) {
    const model = queue.shift()
    if (!model || tried.has(model)) continue
    if (model !== FREE_ROUTER_MODEL && !/:free$/i.test(model) && !modelsCache.ids.includes(model)) continue
    tried.add(model)

    try {
      const result = await postChat(apiKey, referer, { ...body, model })
      lastStatus = result.status
      lastText = result.text
      if (result.status >= 200 && result.status < 300) {
        const actual = usedModelId(result.text, model)
        if (!isCatalogFree(actual) && actual !== FREE_ROUTER_MODEL) {
          await enqueueAlternatives()
          continue
        }
        return { status: result.status, text: result.text, model: actual || model }
      }

      if (wantJson && shouldRetryWithoutJson(result.status, result.text)) {
        const { response_format: _ignoredFormat, ...rest } = body
        const retry = await postChat(apiKey, referer, { ...rest, model })
        lastStatus = retry.status
        lastText = retry.text
        if (retry.status >= 200 && retry.status < 300) {
          const actual = usedModelId(retry.text, model)
          if (!isCatalogFree(actual) && actual !== FREE_ROUTER_MODEL) {
            await enqueueAlternatives()
            continue
          }
          return { status: retry.status, text: retry.text, model: actual || model }
        }
        if ([401, 403].includes(retry.status)) break
        if (!shouldFailover(retry.status, retry.text) && retry.status !== 402) {
          await enqueueAlternatives()
          continue
        }
      }

      if ([401, 403].includes(result.status)) break
      if (shouldFailover(result.status, result.text) || result.status === 402) {
        await enqueueAlternatives()
        continue
      }
      await enqueueAlternatives()
    } catch (err) {
      lastStatus = 502
      lastText = JSON.stringify({ error: { message: err?.message || 'Network request failed' } })
      await enqueueAlternatives()
    }
  }

  return { status: lastStatus, text: lastText, model: first }
}
