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

  if (status === 401 || /401|unauthorized/i.test(raw)) {
    return status
      ? `OpenRouter Error: ${status} Unauthorized${details ? ` — ${details}` : ''}`
      : 'OpenRouter Error: 401 Unauthorized'
  }
  if (status === 402 || /402|credits|payment/i.test(raw)) {
    return `OpenRouter Error: ${status || 402} Payment required${details ? ` — ${details}` : raw ? ` — ${raw}` : ''}`
  }
  if (status === 403 || /403|forbidden/i.test(raw)) {
    return `OpenRouter Error: ${status || 403} Forbidden${details ? ` — ${details}` : ''}`
  }
  if (status === 404 || /model not (found|available)/i.test(raw)) {
    return `OpenRouter Error: ${status || 404} Model not available${details ? ` — ${details}` : raw ? ` — ${raw}` : ''}`
  }
  if (status === 429 || /rate limit/i.test(raw)) {
    return `OpenRouter Error: ${status || 429} Rate limited${details ? ` — ${details}` : ''}`
  }
  if (status === 503 || /api key missing|not configured|NO_API_KEY|API_KEY_MISSING/i.test(raw)) {
    return 'OpenRouter Error: API key missing'
  }
  if (err?.name === 'AbortError' || /abort|timeout/i.test(raw)) {
    return 'OpenRouter Error: Request timed out'
  }
  if (/failed to fetch|network request failed|fetch failed/i.test(raw)) {
    return `OpenRouter Error: Network request failed${status ? ` (${status})` : ''}${details ? ` — ${details}` : ''}`
  }
  if (/json parsing failed|no json object/i.test(raw)) {
    return `OpenRouter Error: ${raw}`
  }
  if (status) {
    return `OpenRouter Error: ${status} ${raw || 'Request failed'}${details && details !== raw ? ` — ${details}` : ''}`
  }
  return `OpenRouter Error: ${raw || 'Unknown error'}`
}
