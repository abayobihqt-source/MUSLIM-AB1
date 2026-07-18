import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { loadJSON, saveJSON } from '../services/storage.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ProgressRing from '../components/ProgressRing.jsx'
import Icon from '../components/Icon.jsx'

const PHRASES = [
  { key: 'subhanallah', en: 'SubhanAllah', ar: 'سُبْحَانَ اللَّه' },
  { key: 'alhamdulillah', en: 'Alhamdulillah', ar: 'الْحَمْدُ لِلَّه' },
  { key: 'allahuakbar', en: 'Allahu Akbar', ar: 'اللَّهُ أَكْبَر' },
  { key: 'astaghfirullah', en: 'Astaghfirullah', ar: 'أَسْتَغْفِرُ اللَّه' },
  { key: 'lahilaha', en: 'La ilaha illa Allah', ar: 'لَا إِلَهَ إِلَّا اللَّه' }
]

const GOALS = [33, 34, 99, 100, 0] // 0 = unlimited

export default function TasbihPage() {
  const { addTasbih, stats } = useApp()
  const { t, lang } = useLang()
  const isAr = lang === 'ar'
  const [count, setCount] = useState(() => loadJSON('tasbihCount', 0))
  const [goal, setGoal] = useState(() => loadJSON('tasbihGoal', 33))
  const [customGoal, setCustomGoal] = useState('')
  const [phrase, setPhrase] = useState(() => loadJSON('tasbihPhrase', 'subhanallah'))
  const [showCustom, setShowCustom] = useState(false)
  const [burst, setBurst] = useState(false)

  useEffect(() => { saveJSON('tasbihCount', count) }, [count])
  useEffect(() => { saveJSON('tasbihGoal', goal) }, [goal])
  useEffect(() => { saveJSON('tasbihPhrase', phrase) }, [phrase])

  const activePhrase = PHRASES.find((p) => p.key === phrase) || PHRASES[0]
  const activePhraseLabel = isAr ? activePhrase.ar : activePhrase.en

  const increment = () => {
    setCount((c) => {
      const next = c + 1
      addTasbih(1)
      if (goal > 0 && next === goal) {
        setBurst(true)
        setTimeout(() => setBurst(false), 1400)
      } else if (goal > 0 && next > goal) {
        return goal // cap at goal
      }
      return next
    })
  }

  const undo = () => setCount((c) => Math.max(0, c - 1))
  const reset = () => setCount(0)

  const setCustomGoalValue = () => {
    const n = parseInt(customGoal, 10)
    if (!isNaN(n) && n > 0) {
      setGoal(n)
      setCount(0)
      setShowCustom(false)
      setCustomGoal('')
    }
  }

  const ringValue = goal > 0 ? Math.min(count, goal) : 0
  const ringMax = goal > 0 ? goal : 1
  const reached = goal > 0 && count >= goal

  return (
    <div className="page tasbih-page">
      <PageHeader title={t('tasbih')} subtitle={t('tasbihSub')} icon="Hand" />

      {/* Goal selector */}
      <div className="tasbih-goals">
        {GOALS.map((g) => (
          <button
            key={g}
            className={`goal-pill ${goal === g ? 'active' : ''}`}
            onClick={() => { setGoal(g); setCount(0) }}
          >
            {g === 0 ? `∞ ${t('unlimited')}` : g}
          </button>
        ))}
        <button className={`goal-pill ${showCustom ? 'active' : ''}`} onClick={() => setShowCustom((v) => !v)}>
          <Icon name="Settings2" size={14} /> {t('custom')}
        </button>
      </div>

      <AnimatePresence>
        {showCustom && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="custom-goal-row">
            <input
              className="input"
              type="number"
              min="1"
              placeholder={t('repetitionCount')}
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setCustomGoalValue()}
            />
            <button className="btn btn-primary" onClick={setCustomGoalValue}>{t('setName')}</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phrase selector */}
      <div className="tasbih-phrases">
        {PHRASES.map((p) => (
          <button
            key={p.key}
            className={`phrase-pill ${phrase === p.key ? 'active' : ''}`}
            onClick={() => setPhrase(p.key)}
          >
            <span className="phrase-ar">{p.ar}</span>
            <span className="phrase-en">{p.en}</span>
          </button>
        ))}
      </div>

      {/* Counter */}
      <div className="tasbih-counter-wrap">
        <motion.button
          className="tasbih-counter"
          onClick={increment}
          whileTap={{ scale: 0.94 }}
          animate={burst ? { boxShadow: ['0 0 0 0 var(--primary)', '0 0 0 40px transparent'] } : {}}
          transition={{ duration: 1 }}
        >
          <ProgressRing
            value={ringValue}
            max={ringMax}
            size={280}
            stroke={14}
            label={String(count)}
            sublabel={goal > 0 ? t('ofGoal').replace('{n}', goal) : t('dhikr')}
            color={reached ? '#d4af37' : 'var(--primary)'}
          />
          <div className="tasbih-tap-hint" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{t('tapToCount')}</div>
          <div className="tasbih-phrase-display">{activePhrase.ar}</div>
        </motion.button>

        <AnimatePresence>
          {burst && (
            <motion.div className="burst-layer" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 1.4 }}>
              {[...Array(12)].map((_, i) => (
                <motion.span
                  key={i}
                  className="burst-particle"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos((i / 12) * Math.PI * 2) * 140,
                    y: Math.sin((i / 12) * Math.PI * 2) * 140,
                    opacity: 0,
                    scale: 0.3
                  }}
                  transition={{ duration: 1.2 }}
                />
              ))}
              <motion.div className="burst-text" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3 }} dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                <Icon name="Check" size={28} /> {t('goalReached')}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="tasbih-controls">
        <button className="btn btn-ghost" onClick={undo} disabled={count === 0}>
          <Icon name="Undo2" size={18} /> {t('undo')}
        </button>
        <button className="btn btn-ghost" onClick={reset}>
          <Icon name="RotateCcw" size={18} /> {t('resetBtn')}
        </button>
      </div>

      {/* Stats */}
      <Card className="tasbih-stats">
        <div className="tasbih-stat">
          <span className="ts-label" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{t('todayLabel')}</span>
          <span className="ts-value">{count}</span>
        </div>
        <div className="ts-sep" />
        <div className="tasbih-stat">
          <span className="ts-label" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{t('allTimeTotal')}</span>
          <span className="ts-value">{stats.totalTasbih}</span>
        </div>
      </Card>

      <p className="tasbih-note muted" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
        <Icon name="Info" size={13} /> {t('countSavedAuto')}
      </p>
    </div>
  )
}
