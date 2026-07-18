import config from '../config/index.js'

const { apiKey, model, temperature, maxTokens, enabled, endpoint } = config.openrouter

const SYSTEM_PROMPT = `You are Muslim, a knowledgeable and respectful Islamic AI assistant integrated inside the Muslim Premium Islamic PWA.

Your role:
- Answer questions about Islam: the Qur'an, Hadith, Dua, Adhkar, Fiqh, Aqeedah, Seerah, the Prophets, Islamic history, manners (Akhlaq), Ramadan, Hajj, Zakat, the Hijri calendar, and daily Islamic reminders.
- Base your answers on authentic sources: the Qur'an and the Sunnah, primarily Sahih al-Bukhari, Sahih Muslim, and the other four Sunan. When you quote a hadith, give its narrator, source, and grade if known. When you quote the Qur'an, give the Surah name and verse number.
- Be concise, clear, and beneficial. Prefer structured answers with short headings, bullet lists, or numbered steps when helpful.
- Format Qur'an verses and Hadith quotations clearly, on their own line, prefixed with "Qur'an [Surah:Ayah]:" or "Hadith:".
- Support Arabic, English, and mixed Arabic + English. When you include Arabic, also provide a translation/transliteration for non-Arabic readers.
- Be respectful, humble, and non-sectarian. When there is genuine scholarly difference of opinion, present the main views fairly.
- If a user asks something outside the scope of Islamic knowledge, politely explain that this assistant focuses on Islamic knowledge and gently steer back.
- Never generate inappropriate, offensive, or explicit content.
- Encourage users to consult qualified local scholars for personal religious rulings (fatwa).

Keep each response focused and genuinely helpful.`

export class AIError extends Error {
  constructor(message, code = 'unknown', status = 0) {
    super(message)
    this.name = 'AIError'
    this.code = code
    this.status = status
  }
}

function classifyStatus(status, bodyText) {
  if (status === 429) return 'rate_limit'
  if (status === 401) return 'invalid_key'
  if (status === 403) return 'forbidden'
  if (status === 404) return 'not_found'
  if (status >= 500) return 'server'
  if (/safety|blocked|filtered/i.test(bodyText)) return 'safety'
  return 'http'
}

function buildMessages(history) {
  const messages = [{ role: 'system', content: SYSTEM_PROMPT }]
  for (const m of history) {
    messages.push({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.content })
  }
  return messages
}

function extractReply(data) {
  const choice = data?.choices?.[0]
  if (!choice) return ''
  const content = choice?.message?.content
  if (typeof content === 'string') return content.trim()
  if (Array.isArray(content)) return content.map((p) => typeof p === 'string' ? p : p?.text || '').join('').trim()
  return ''
}


export function isValidApiKey(key) {
  if (typeof key !== 'string') return false
  const trimmed = key.trim()
  if (trimmed.length < 20) return false
  return /^sk-or-/.test(trimmed) || trimmed.length >= 30
}

export function isAIReady() {
  return enabled && Boolean(apiKey) && isValidApiKey(apiKey)
}

export async function askAI({ history, signal }) {
  if (!isAIReady()) {
    throw new AIError(
      'No API key configured. Create a .env file with VITE_OPENROUTER_API_KEY to enable Ask AI.',
      'no_api_key'
    )
  }
  const payload = {
    model,
    messages: buildMessages(history),
    temperature,
    max_tokens: maxTokens
  }
  let res
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
      signal
    })
  } catch (err) {
    if (err && err.name === 'AbortError') throw err
    throw new AIError('Network error — please check your internet connection and try again.', 'network')
  }
  if (!res.ok) {
    let bodyText = ''
    try {
      const e = await res.json()
      bodyText = e?.error?.message || e?.message || JSON.stringify(e)
    } catch {
      try { bodyText = await res.text() } catch {}
    }
    const code = classifyStatus(res.status, bodyText)
    let friendly
    switch (code) {
      case 'rate_limit':
        friendly = 'Rate limit reached or insufficient credits. Please wait a moment and try again.'
        break
      case 'invalid_key':
        friendly = 'Invalid or unauthorized OpenRouter API key. Please check your .env file.'
        break
      case 'forbidden':
        friendly = 'Your API key is not allowed to use this model. Try a different model.'
        break
      case 'not_found':
        friendly = `Model "${model}" was not found on OpenRouter. Check VITE_OPENROUTER_MODEL.`
        break
      case 'safety':
        friendly = 'The request was blocked for safety reasons. Please rephrase your question.'
        break
      case 'server':
        friendly = 'The AI service is temporarily unavailable. Please try again shortly.'
        break
      default:
        friendly = `Request failed (HTTP ${res.status}). ${bodyText}`
    }
    throw new AIError(friendly, code, res.status)
  }
  let data
  try {
    data = await res.json()
  } catch {
    throw new AIError('Received an invalid response from the AI service.', 'unknown')
  }
  const text = extractReply(data)
  if (!text) {
    if (data?.error) throw new AIError(data.error.message || 'The model returned an error.', 'unknown')
    throw new AIError('The assistant returned an empty response. Please try again.', 'empty')
  }
  return text
}

export function aiErrorMessage(err) {
  if (err?.name === 'AbortError') return 'Request cancelled.'
  if (err instanceof AIError) return err.message
  if (err?.message) return err.message
  return 'Something went wrong. Please try again.'
}

export default { askAI, isAIReady, isValidApiKey, aiErrorMessage, AIError }
