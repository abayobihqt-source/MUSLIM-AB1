# =============================================================================
#  AB1 — Standalone Ask AI proxy for Google Cloud Vertex AI
# =============================================================================
#  This is an OPTIONAL, minimal Node.js / Bun proxy you can deploy alongside
#  the standalone AB1 build (e.g. when running it inside an Android WebView
#  or hosting it on its own domain). It authenticates to Google Cloud with
#  Application Default Credentials and calls Vertex AI Gemini 2.0 Flash.
#
#  The Next.js host already includes the same proxy at /api/ask-ai, so you
#  only need this if you are NOT serving AB1 from the Next.js app.
#
#  ── Run it ────────────────────────────────────────────────────────────────
#    1. Install the one dependency:
#         npm install google-auth-library   (or: bun add google-auth-library)
#    2. Set environment variables (see .env.example at the repo root):
#         GOOGLE_CLOUD_PROJECT=your-gcp-project-id
#         GOOGLE_CLOUD_LOCATION=global
#         VERTEX_MODEL=gemini-2.0-flash
#         PORT=8080                       (optional, default 8080)
#         AB1_ORIGIN=https://your-ab1-domain.com   (for CORS — optional)
#    3. Authenticate with Google Cloud:
#         gcloud auth application-default login
#       OR  set GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
#    4. Start:
#         node server/ask-ai-proxy.js      (or: bun server/ask-ai-proxy.js)
#    5. In AB1's src/config/ai.config.js set:
#         AI_PROXY_URL = 'http://localhost:8080/ask-ai'   (or your deployed URL)
#    6. Rebuild AB1 (npm run build) and redeploy.
# =============================================================================

const http = require('http')
const { GoogleAuth } = require('google-auth-library')

const PORT = parseInt(process.env.PORT || '8080', 10)
const PROJECT = process.env.GOOGLE_CLOUD_PROJECT || ''
const LOCATION = process.env.GOOGLE_CLOUD_LOCATION || 'global'
const MODEL = process.env.VERTEX_MODEL || 'gemini-2.0-flash'
const ALLOWED_ORIGIN = process.env.AB1_ORIGIN || '*'

const SCOPES = ['https://www.googleapis.com/auth/cloud-platform']
const auth = new GoogleAuth({ scopes: SCOPES })
let _client = null
async function getClient() {
  if (!_client) _client = await auth.getClient()
  return _client
}

function buildEndpoint() {
  const host =
    LOCATION === 'global' ? 'aiplatform.googleapis.com' : `${LOCATION}-aiplatform.googleapis.com`
  return `https://${host}/v1/projects/${encodeURIComponent(PROJECT)}/locations/${encodeURIComponent(LOCATION)}/publishers/google/models/${encodeURIComponent(MODEL)}:generateContent`
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN)
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

function sendJson(res, status, body) {
  setCors(res)
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = ''
    req.on('data', (c) => { data += c })
    req.on('end', () => resolve(data))
  })
}

function buildContents(messages) {
  return messages.map((m) => ({
    role: m.role === 'ai' || m.role === 'model' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }))
}

function extractText(candidates) {
  if (!Array.isArray(candidates) || !candidates.length) return ''
  const parts = candidates[0]?.content?.parts
  if (!Array.isArray(parts)) return ''
  return parts.map((p) => p?.text || '').join('').trim()
}

const server = http.createServer(async (req, res) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    setCors(res)
    res.statusCode = 204
    return res.end()
  }

  // Health check
  if (req.method === 'GET') {
    return sendJson(res, 200, {
      proxy: true,
      configured: Boolean(PROJECT),
      project: PROJECT || '(not set)',
      location: LOCATION,
      model: MODEL
    })
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' })
  }

  if (!PROJECT) {
    return sendJson(res, 500, {
      error: 'Vertex AI is not configured. Set GOOGLE_CLOUD_PROJECT on the server and authenticate with Google Cloud (Vertex AI User role required).'
    })
  }

  let body
  try {
    body = JSON.parse(await readBody(req))
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON body.' })
  }
  const messages = body.messages || body.history || []
  if (!Array.isArray(messages) || !messages.length) {
    return sendJson(res, 400, { error: 'No messages provided.' })
  }

  // Auth
  let token
  try {
    const client = await getClient()
    const tok = await client.getAccessToken()
    token = (tok?.token || client.credentials?.access_token || '').toString()
    if (!token) throw new Error('No token')
  } catch (err) {
    console.error('[ask-ai-proxy] auth failed:', err?.message || err)
    return sendJson(res, 401, {
      error: 'Google Cloud authentication failed. Run `gcloud auth application-default login` or set GOOGLE_APPLICATION_CREDENTIALS.'
    })
  }

  const payload = {
    contents: buildContents(messages),
    generationConfig: body.generationConfig || { temperature: 0.7, topK: 40, topP: 0.95, maxOutputTokens: 2048 },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
    ]
  }
  if (body.systemInstruction) payload.systemInstruction = { parts: [{ text: body.systemInstruction }] }

  let vRes
  try {
    vRes = await fetch(buildEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    })
  } catch (err) {
    console.error('[ask-ai-proxy] vertex fetch failed:', err?.message || err)
    return sendJson(res, 502, { error: 'Could not reach Google Cloud Vertex AI.' })
  }

  if (!vRes.ok) {
    let errText = ''
    try { const e = await vRes.json(); errText = e?.error?.message || JSON.stringify(e) } catch { try { errText = await vRes.text() } catch {} }
    console.error(`[ask-ai-proxy] vertex ${vRes.status}:`, errText)
    return sendJson(res, vRes.status, { error: `Vertex AI request failed (HTTP ${vRes.status}).`, detail: errText })
  }

  let data
  try { data = await vRes.json() } catch { return sendJson(res, 502, { error: 'Invalid response from Vertex AI.' }) }

  if (data?.promptFeedback?.blockReason) {
    return sendJson(res, 400, { error: 'The request was blocked for safety reasons.' })
  }
  const text = extractText(data?.candidates)
  if (!text) {
    if (data?.candidates?.[0]?.finishReason === 'SAFETY') {
      return sendJson(res, 400, { error: 'The response was filtered for safety.' })
    }
    return sendJson(res, 502, { error: 'The assistant returned an empty response.' })
  }
  return sendJson(res, 200, { text })
})

server.listen(PORT, () => {
  console.log(`[ask-ai-proxy] listening on http://localhost:${PORT}`)
  console.log(`[ask-ai-proxy] project=${PROJECT || '(not set)'}  location=${LOCATION}  model=${MODEL}`)
})
