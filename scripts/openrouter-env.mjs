import fs from 'node:fs'
import path from 'node:path'

const DEFAULT_MODEL = 'openai/gpt-4o-mini'
const PLACEHOLDER = /your_openrouter_api_key/i

function parseDotenv(content) {
  const out = {}
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
    if (!match) continue
    let value = match[2].trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    out[match[1]] = value
  }
  return out
}

function usable(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed || PLACEHOLDER.test(trimmed)) return ''
  return trimmed
}

function readEnvFiles(cwd, mode) {
  const merged = {}
  const files = ['.env', '.env.local', `.env.${mode}`, `.env.${mode}.local`]
  for (const name of files) {
    const filePath = path.join(cwd, name)
    if (!fs.existsSync(filePath)) continue
    Object.assign(merged, parseDotenv(fs.readFileSync(filePath, 'utf8')))
  }
  return merged
}

export function resolveOpenRouterConfig({ cwd = process.cwd(), mode = 'development' } = {}) {
  const fileEnv = readEnvFiles(cwd, mode)
  const apiKey =
    usable(process.env.VITE_OPENROUTER_API_KEY) ||
    usable(process.env.OPENROUTER_API_KEY) ||
    usable(fileEnv.VITE_OPENROUTER_API_KEY) ||
    usable(fileEnv.OPENROUTER_API_KEY)
  const model =
    usable(process.env.VITE_OPENROUTER_MODEL) ||
    usable(process.env.OPENROUTER_MODEL) ||
    usable(fileEnv.VITE_OPENROUTER_MODEL) ||
    usable(fileEnv.OPENROUTER_MODEL) ||
    DEFAULT_MODEL

  return { apiKey, model }
}
