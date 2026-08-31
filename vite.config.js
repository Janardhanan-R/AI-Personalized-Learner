import { resolveOpenRouterConfig } from './scripts/openrouter-env.mjs'
import { completeWithFreeFailover, FREE_ROUTER_MODEL } from './scripts/openrouter-free-router.mjs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function openRouterProxy(mode) {
  async function handle(req, res) {
    res.setHeader('Content-Type', 'application/json')
    const { apiKey, model } = resolveOpenRouterConfig({ cwd: process.cwd(), mode })
    const preferredModel = model || FREE_ROUTER_MODEL

    if (req.method === 'GET') {
      res.statusCode = 200
      res.end(JSON.stringify({ configured: Boolean(apiKey), model: preferredModel, routing: 'free' }))
      return
    }

    if (req.method === 'OPTIONS') {
      res.statusCode = 204
      res.end()
      return
    }

    if (req.method !== 'POST') {
      res.statusCode = 405
      res.end(JSON.stringify({ error: { message: 'Method not allowed' } }))
      return
    }

    if (!apiKey) {
      res.statusCode = 503
      res.end(JSON.stringify({ error: { message: 'API key missing', code: 'API_KEY_MISSING' } }))
      return
    }

    try {
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const incoming = JSON.parse(Buffer.concat(chunks).toString() || '{}')
      const { Authorization: _ignoredAuth, model: _ignoredModel, ...safeIncoming } = incoming
      const result = await completeWithFreeFailover({
        apiKey,
        preferredModel,
        referer: 'http://localhost:5173',
        body: safeIncoming,
      })
      if (result.status >= 400) {
        console.info(`[openrouter] free-route failed status=${result.status}`)
      }
      res.statusCode = result.status
      res.end(result.text)
    } catch (err) {
      res.statusCode = 502
      res.end(JSON.stringify({ error: { message: err?.message || 'Network request failed' } }))
    }
  }

  return {
    name: 'openrouter-proxy',
    configureServer(server) {
      const { apiKey, model } = resolveOpenRouterConfig({ cwd: process.cwd(), mode })
      console.info(`[openrouter] configured=${Boolean(apiKey)} routing=free model=${model || FREE_ROUTER_MODEL}`)
      server.middlewares.use('/api/openrouter', handle)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/openrouter', handle)
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), openRouterProxy(mode)],
  envDir: process.cwd(),
}))
