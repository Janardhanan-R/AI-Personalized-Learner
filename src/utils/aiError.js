function sanitize(text) {
  return String(text || '')
    .replace(/sk-[a-zA-Z0-9_-]+/g, '[redacted]')
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/^OpenRouter Error:\s*/i, '')
    .trim()
}

export function formatOpenRouterError(err) {
  const status = err?.status
  const raw = sanitize(err?.message || String(err || 'Unknown error'))
  const details = sanitize(err?.details || '')
  const extra = details && details !== raw ? ` — ${details}` : ''

  if (status === 401 || /401|unauthorized/i.test(raw)) {
    return `OpenRouter Error: ${status || 401} Unauthorized${raw && !/unauthorized/i.test(raw) ? ` — ${raw}` : extra}`
  }
  if (status === 402 || /402|credits|payment/i.test(raw)) {
    return `OpenRouter Error: ${status || 402} Payment required${raw ? ` — ${raw}` : extra}`
  }
  if (status === 403 || /403|forbidden/i.test(raw)) {
    return `OpenRouter Error: ${status || 403} Forbidden${raw ? ` — ${raw}` : extra}`
  }
  if (status === 429 || /rate limit/i.test(raw)) {
    return `OpenRouter Error: ${status || 429} Rate limited${raw ? ` — ${raw}` : extra}`
  }
  if (status === 503 || /api key missing|not configured|NO_API_KEY|API_KEY_MISSING/i.test(raw)) {
    return `OpenRouter Error: API key missing${raw && !/api key missing/i.test(raw) ? ` — ${raw}` : ''}`
  }
  if (err?.name === 'AbortError' || /abort|timeout/i.test(raw)) {
    return 'OpenRouter Error: Request timed out'
  }
  if (/failed to fetch|network request failed|fetch failed/i.test(raw)) {
    return `OpenRouter Error: Network request failed${status ? ` (${status})` : ''}${extra}`
  }
  if (/json parsing failed|no json object/i.test(raw)) {
    return `OpenRouter Error: ${raw}`
  }
  if (status === 404) {
    return `OpenRouter Error: 404 ${raw || 'Not found'}${extra}`
  }
  if (status) {
    return `OpenRouter Error: ${status} ${raw || 'Request failed'}${extra}`
  }
  return `OpenRouter Error: ${raw || 'Unknown error'}`
}
