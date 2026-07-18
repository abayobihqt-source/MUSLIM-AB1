import { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2, Trash2, Copy, Check, Plus, AlertCircle, Sparkles, Bot, User as UserIcon, ArrowDown } from 'lucide-react'
import { askAI, aiErrorMessage, isAIReady, AIError } from '../services/ai.js'
import { loadJSON, saveJSON, removeKey } from '../services/storage.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Markdown from '../components/Markdown.jsx'
import Icon from '../components/Icon.jsx'

const STORAGE_KEY = 'aiChat'
const SCROLL_THRESHOLD = 120

const SUGGESTIONS = [
  { icon: 'BookOpen', labelKey: 'suggestionExplainFatihah', prompt: 'Explain Surah Al-Fatiha — its meaning, themes, and why it is recited in every unit of prayer.' },
  { icon: 'Sparkles', labelKey: 'suggestionIkhlas', prompt: 'What is the meaning of Ikhlas (sincerity) in Islam and why is it so important?' },
  { icon: 'ScrollText', labelKey: 'suggestionExplainHadith', prompt: 'Explain the hadith "Actions are but by intentions" — its narrator, source, meaning, and lessons.' },
  { icon: 'HandHeart', labelKey: 'suggestionTeachPray', prompt: 'Teach me how to pray Salah step by step, with the Arabic and the meaning of each part.' },
  { icon: 'Sun', labelKey: 'suggestionTodayReminder', prompt: 'Give me a short, beneficial Islamic reminder for today, with a hadith or a verse.' }
]

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8) }

export default function AskAI() {
  const navigate = useNavigate()
  const location = useLocation()
  const initialMessage = (location.state && location.state.initialMessage) || ''
  const { t } = useLang()
  const { incrementAIQuestions } = useApp()
  const [messages, setMessages] = useState(() => loadJSON(STORAGE_KEY, []))
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showScrollDown, setShowScrollDown] = useState(false)
  const [copiedId, setCopiedId] = useState(null)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const abortRef = useRef(null)
  const sentInitialRef = useRef(false)
  const ready = isAIReady()
  const hasMessages = messages.length > 0

  useEffect(() => { saveJSON(STORAGE_KEY, messages) }, [messages])

  const scrollToBottom = useCallback((smooth = true) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  useEffect(() => { scrollToBottom(false) }, [])
  useEffect(() => { if (hasMessages) scrollToBottom(true) }, [messages, loading, scrollToBottom, hasMessages])

  const onScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setShowScrollDown(el.scrollHeight - el.scrollTop - el.clientHeight > SCROLL_THRESHOLD)
  }, [])

  // If an initialMessage is passed via router state (from the Offline Assistant "Ask AI" button), send it once.
  useEffect(() => {
    if (initialMessage && ready && !sentInitialRef.current) {
      sentInitialRef.current = true
      send(initialMessage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage, ready])

  const send = async (text) => {
    const content = (text ?? input).trim()
    if (!content || loading) return
    if (!ready) {
      setError(new AIError(t('apikeyRequired') + ' — src/config/ai.config.js', 'no_api_key'))
      setInput('')
      return
    }
    setError(null)
    setInput('')
    incrementAIQuestions()
    const userMsg = { id: uid(), role: 'user', content, ts: Date.now() }
    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    setLoading(true)
    const apiHistory = nextHistory.filter((m) => m.role === 'user' || (m.role === 'ai' && !m.error)).map((m) => ({ role: m.role, content: m.content }))
    const controller = new AbortController()
    abortRef.current = controller
    try {
      const reply = await askAI({ history: apiHistory, signal: controller.signal })
      setMessages((prev) => [...prev, { id: uid(), role: 'ai', content: reply, ts: Date.now() }])
    } catch (err) {
      if (err?.name === 'AbortError') { setLoading(false); return }
      setMessages((prev) => [...prev, { id: uid(), role: 'ai', content: aiErrorMessage(err), error: true, ts: Date.now() }])
    } finally {
      setLoading(false)
      abortRef.current = null
    }
  }

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }
  const newChat = () => { if (loading && abortRef.current) abortRef.current.abort(); setMessages([]); removeKey(STORAGE_KEY); setError(null); setInput(''); inputRef.current?.focus() }
  const clearChat = () => { if (loading && abortRef.current) abortRef.current.abort(); setMessages([]); removeKey(STORAGE_KEY); setError(null) }

  const copyMessage = async (msg) => {
    try { await navigator.clipboard.writeText(msg.content); setCopiedId(msg.id); setTimeout(() => setCopiedId(null), 1800) }
    catch {
      const ta = document.createElement('textarea'); ta.value = msg.content; document.body.appendChild(ta); ta.select()
      try { document.execCommand('copy') } catch {}
      document.body.removeChild(ta); setCopiedId(msg.id); setTimeout(() => setCopiedId(null), 1800)
    }
  }

  return (
    <div className="ask-ai-page">
      <div className="ai-header glass">
        <div className="ai-header-left">
          <span className="ai-logo-chip"><Icon name="Sparkles" size={20} /></span>
          <div>
            <h1 className="ai-title">{t('askAI')}</h1>
            <span className="ai-subtitle">{t('aiAssistant')}</span>
          </div>
        </div>
        <div className="ai-header-actions">
          <button className="icon-btn" onClick={newChat} title={t('newChat')} aria-label={t('newChat')}><Plus size={18} /></button>
          <button className="icon-btn" onClick={clearChat} title={t('clearConversation')} aria-label={t('clearConversation')} disabled={!hasMessages}><Trash2 size={18} /></button>
        </div>
      </div>

      {!ready && (
        <div className="ai-status-pill warning">
          <AlertCircle size={14} />
          <span>{t('apikeyRequired')} — see <code>src/config/ai.config.js</code></span>
        </div>
      )}

      <div className="ai-scroll" ref={scrollRef} onScroll={onScroll}>
        {!hasMessages ? (
          <WelcomeScreen onPick={(p) => send(p)} ready={ready} t={t} />
        ) : (
          <div className="ai-messages">
            <AnimatePresence initial={false}>
              {messages.map((m) => <MessageBubble key={m.id} msg={m} copied={copiedId === m.id} onCopy={() => copyMessage(m)} t={t} />)}
            </AnimatePresence>
            {loading && <TypingIndicator t={t} />}
          </div>
        )}
        {error && !hasMessages && (
          <div className="ai-error-banner" style={{ margin: '0 4px 16px' }}>
            <AlertCircle size={16} /><span>{aiErrorMessage(error)}</span>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showScrollDown && hasMessages && (
          <motion.button className="ai-scroll-btn" onClick={() => scrollToBottom(true)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} aria-label={t('scrollToLatest')}>
            <ArrowDown size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="ai-composer-wrap">
        <div className="ai-composer glass">
          <textarea ref={inputRef} className="ai-input" placeholder={ready ? t('askAboutIslam') : t('apikeyRequired')} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} rows={1} disabled={loading} aria-label={t('sendMessage')} />
          <button className="ai-send-btn" onClick={() => send()} disabled={loading || !input.trim()} aria-label={t('sendMessage')}>
            {loading ? <Loader2 size={20} className="spin" /> : <Send size={20} />}
          </button>
        </div>
        <p className="ai-hint">{t('aiHint')}</p>
      </div>
    </div>
  )
}

function WelcomeScreen({ onPick, ready, t }) {
  return (
    <motion.div className="ai-welcome" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <motion.div className="ai-welcome-logo" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4, type: 'spring', stiffness: 140 }}>
        <Sparkles size={36} />
      </motion.div>
      <ArabicText size="xl" className="ai-welcome-salam">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</ArabicText>
      <h2 className="ai-welcome-title">{t('aiWelcome')}</h2>
      <p className="ai-welcome-sub">{t('aiWelcomeSub')}</p>
      <div className="ai-suggestions">
        {SUGGESTIONS.map((s, i) => (
          <motion.button key={i} className="ai-suggestion-card" onClick={() => ready && onPick(s.prompt)} disabled={!ready} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.25 }} whileHover={ready ? { y: -3 } : undefined} whileTap={ready ? { scale: 0.98 } : undefined}>
            <span className="ai-suggestion-ic"><Icon name={s.icon} size={18} /></span>
            <span className="ai-suggestion-label">{t(s.labelKey)}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

function MessageBubble({ msg, copied, onCopy, t }) {
  const isUser = msg.role === 'user'
  const isError = !!msg.error
  return (
    <motion.div className={`ai-msg-row ${isUser ? 'is-user' : 'is-ai'}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <div className={`ai-avatar ${isUser ? 'user' : 'ai'}`}>{isUser ? <UserIcon size={16} /> : <Bot size={16} />}</div>
      <div className={`ai-bubble ${isUser ? 'user' : 'ai'} ${isError ? 'error' : ''}`}>
        {isError ? (<div className="ai-error-text"><AlertCircle size={14} style={{ display: 'inline', marginInlineEnd: 6, verticalAlign: 'middle' }} />{msg.content}</div>)
        : isUser ? (<p className="ai-msg-text" dir="auto">{msg.content}</p>)
        : (<Markdown>{msg.content}</Markdown>)}
        {!isUser && !isError && (
          <div className="ai-bubble-actions">
            <button className="ai-action-btn" onClick={onCopy} aria-label={t('copy')}>{copied ? <Check size={13} /> : <Copy size={13} />}<span>{copied ? t('copied') : t('copy')}</span></button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function TypingIndicator({ t }) {
  return (
    <motion.div className="ai-msg-row is-ai" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="ai-avatar ai"><Bot size={16} /></div>
      <div className="ai-bubble ai typing">
        <span className="ai-typing-label">{t('aiTyping')}</span>
        <span className="ai-dots"><span /><span /><span /></span>
      </div>
    </motion.div>
  )
}
