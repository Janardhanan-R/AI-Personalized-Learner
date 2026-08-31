import { completeWithFreeFailover, FREE_ROUTER_MODEL } from '../scripts/openrouter-free-router.mjs'
import { resolveOpenRouterConfig } from '../scripts/openrouter-env.mjs'

function referer(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host || process.env.VERCEL_URL
  if (!host) return 'http://localhost:5173'
  const proto = req.headers['x-forwarded-proto'] || (process.env.VERCEL_URL ? 'https' : 'http')
  return `${proto}://${host}`
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')
  const { apiKey, model } = resolveOpenRouterConfig({
    cwd: process.cwd(),
    mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  })
  const preferredModel = model || FREE_ROUTER_MODEL

  if (req.method === 'GET') {
    res.status(200).json({ configured: Boolean(apiKey), model: preferredModel, routing: 'free' })
    return
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: { message: 'Method not allowed' } })
    return
  }

  if (!apiKey) {
    res.status(503).json({ error: { message: 'API key missing', code: 'API_KEY_MISSING' } })
    return
  }

  try {
    const incoming = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
    const { Authorization: _ignoredAuth, model: _ignoredModel, ...safeIncoming } = incoming
    const result = await completeWithFreeFailover({
      apiKey,
      preferredModel,
      referer: referer(req),
      body: safeIncoming,
    })
    res.status(result.status).send(result.text)
  } catch (err) {
    res.status(502).json({ error: { message: err?.message || 'Network request failed' } })
  }
}
