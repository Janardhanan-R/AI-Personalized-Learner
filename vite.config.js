import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolveOpenRouterConfig } from './scripts/openrouter-env.mjs'

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

function openRouterProxy(mode) {
  async function handle(req, res) {
    res.setHeader('Content-Type', 'application/json')
    const { apiKey, model } = resolveOpenRouterConfig({ cwd: process.cwd(), mode })

    if (req.method === 'GET') {
      res.statusCode = 200
      res.end(JSON.stringify({ configured: Boolean(apiKey), model }))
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
      const { Authorization: _ignoredAuth, ...safeIncoming } = incoming
      const response = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5173',
          'X-Title': 'AI Personalized Learning Path Recommender',
        },
        body: JSON.stringify({
          ...safeIncoming,
          model: safeIncoming.model || model,
        }),
      })
      const text = await response.text()
      res.statusCode = response.status
      res.end(text)
    } catch (err) {
      res.statusCode = 502
      res.end(JSON.stringify({ error: { message: err?.message || 'Network request failed' } }))
    }
  }

  return {
    name: 'openrouter-proxy',
    configureServer(server) {
      const { apiKey, model } = resolveOpenRouterConfig({ cwd: process.cwd(), mode })
      console.info(`[openrouter] configured=${Boolean(apiKey)} model=${model}`)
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
