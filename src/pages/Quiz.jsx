// Muslim — Islamic Quiz page
// 100 levels with locked / unlocked / completed states, XP, and a per-level
// quiz Modal that walks through the 5 questions.

import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizLevels, quizCategories } from '../data/quiz.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import { cn } from '../utils/helpers.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Tabs from '../components/Tabs.jsx'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import EmptyState from '../components/EmptyState.jsx'

const DIFFICULTY_COLOR = {
  easy: '#16a34a',
  medium: '#f59e0b',
  hard: '#ef4444',
}

const TOTAL_LEVELS = quizLevels.length
const DEFAULT_PROGRESS = { completedLevels: [], xp: 0, currentLevel: 1 }

export default function QuizPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const { markQuizLevelCompleted } = useApp()
  const [progress, setProgress] = useLocalStorage('quizProgress', DEFAULT_PROGRESS)
  const [activeCat, setActiveCat] = useState('all')
  const [activeLevel, setActiveLevel] = useState(null)

  const completedSet = useMemo(
    () => new Set(progress.completedLevels || []),
    [progress.completedLevels]
  )

  const isUnlocked = (lvl) => lvl === 1 || completedSet.has(lvl - 1)

  const tabs = useMemo(
    () => [
      { id: 'all', label: t('all'), icon: 'LayoutGrid' },
      ...quizCategories.map((c) => ({ id: c.id, label: isAr ? c.nameAr : c.name, icon: c.icon })),
    ],
    [isAr, t]
  )

  const filtered = useMemo(
    () => (activeCat === 'all' ? quizLevels : quizLevels.filter((l) => l.category === activeCat)),
    [activeCat]
  )

  const totalXP = quizLevels.reduce((sum, l) => sum + (l.xp || 0), 0)
  const completedCount = completedSet.size
  const overallPct = Math.round((completedCount / TOTAL_LEVELS) * 100)

  const handleComplete = (level, correctCount) => {
    markQuizLevelCompleted(level.id)
    setProgress((prev) => {
      const completed = new Set(prev.completedLevels || [])
      completed.add(level.id)
      const newlyCompleted = !((prev.completedLevels || []).includes(level.id))
      const xpGain = newlyCompleted ? level.xp * (correctCount === level.questions.length ? 1 : 0.5) | 0 : 0
      return {
        completedLevels: [...completed].sort((a, b) => a - b),
        xp: (prev.xp || 0) + xpGain,
        currentLevel: Math.max(prev.currentLevel || 1, level.id + 1),
      }
    })
  }

  return (
    <div className="page">
      <PageHeader title={t('quiz')} subtitle={t('quizSub')} icon="GraduationCap" />

      {/* XP + overall progress */}
      <Card className="quiz-overview" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <div
          className="quiz-overview__xp"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px 14px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary-soft)',
            color: 'var(--primary)',
            minWidth: 88,
          }}
        >
          <Icon name="Zap" size={22} />
          <div style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1 }}>{progress.xp || 0}</div>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('xp')}</div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.82rem', color: 'var(--text-soft)', fontWeight: 600 }}>
            <span>{t('completed')}: {completedCount} / {TOTAL_LEVELS}</span>
            <span>{overallPct}%</span>
          </div>
          <ProgressBar value={overallPct} max={100} showValue={false} />
        </div>
      </Card>

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="quiz-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 12, marginTop: 16 }}>
          {filtered.map((lvl, i) => {
            const unlocked = isUnlocked(lvl.id)
            const completed = completedSet.has(lvl.id)
            const color = DIFFICULTY_COLOR[lvl.difficulty] || 'var(--primary)'
            const cat = quizCategories.find((c) => c.id === lvl.category)
            return (
              <motion.button
                key={lvl.id}
                type="button"
                onClick={() => unlocked && setActiveLevel(lvl)}
                disabled={!unlocked}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.min(i * 0.015, 0.3), duration: 0.25 }}
                className={cn('card glass', 'quiz-level-card', completed && 'quiz-level-card--done', !unlocked && 'quiz-level-card--locked')}
                style={{
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  alignItems: 'center',
                  textAlign: 'center',
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  borderColor: completed ? color : undefined,
                  opacity: unlocked ? 1 : 0.55,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* category accent strip */}
                <span
                  aria-hidden
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: color,
                    opacity: unlocked ? 1 : 0.4,
                  }}
                />
                <div
                  className="quiz-level-card__num"
                  style={{
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    color: completed ? color : 'var(--text)',
                    lineHeight: 1,
                  }}
                >
                  {lvl.id}
                </div>
                <div
                  className="quiz-level-card__cat"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    color: 'var(--text-soft)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  <Icon name={cat?.icon || 'Lightbulb'} size={11} /> {isAr ? (cat?.nameAr || cat?.name || lvl.category) : (cat?.name || lvl.category)}
                </div>
                <div
                  className="quiz-level-card__meta"
                  style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}
                >
                  <span
                    className="badge"
                    style={{
                      background: `color-mix(in srgb, ${color} 16%, transparent)`,
                      color,
                      fontSize: '0.62rem',
                      padding: '2px 6px',
                      textTransform: 'capitalize',
                    }}
                  >
                    {lvl.difficulty}
                  </span>
                  <span
                    className="badge badge-soft"
                    style={{ fontSize: '0.62rem', padding: '2px 6px', display: 'inline-flex', alignItems: 'center', gap: 2 }}
                  >
                    <Icon name="Zap" size={10} /> {lvl.xp}
                  </span>
                </div>
                {/* status icon */}
                <div style={{ position: 'absolute', top: 6, insetInlineEnd: 6 }}>
                  {completed ? (
                    <span style={{ color, display: 'inline-flex' }}><Icon name="CheckCircle2" size={16} /></span>
                  ) : !unlocked ? (
                    <span style={{ color: 'var(--text-soft)', display: 'inline-flex' }}><Icon name="Lock" size={14} /></span>
                  ) : null}
                </div>
              </motion.button>
            )
          })}
        </div>
      )}

      <AnimatePresence>
        {activeLevel && (
          <QuizModal
            level={activeLevel}
            isAr={isAr}
            onClose={() => setActiveLevel(null)}
            onComplete={handleComplete}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function QuizModal({ level, isAr, onClose, onComplete }) {
  const { t } = useLang()
  const [qIdx, setQIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  // Reset state whenever the level changes (safety).
  useEffect(() => {
    setQIdx(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
  }, [level.id])

  const total = level.questions.length
  const q = level.questions[qIdx]
  const accent = DIFFICULTY_COLOR[level.difficulty] || 'var(--primary)'
  const qText = isAr ? (q.questionAr || q.question) : q.question
  const qExplanation = isAr ? (q.explanationAr || q.explanation) : q.explanation
  const levelTitle = isAr ? (level.arabicTitle || level.title) : level.title
  const difficultyLabel = isAr
    ? ({ easy: 'سهل', medium: 'متوسط', hard: 'صعب' }[level.difficulty] || level.difficulty)
    : level.difficulty

  // Shuffle the options for the current question so the correct answer
  // appears in a random position (not always first). The shuffle is stable
  // per question index — it won't reshuffle on re-render.
  const shuffledOptions = useMemo(() => {
    const opts = isAr ? (q.optionsAr || q.options) : q.options
    // Create array of { originalIndex, text } pairs
    const indexed = opts.map((text, i) => ({ originalIndex: i, text }))
    // Fisher-Yates shuffle (deterministic per qIdx via a seeded PRNG)
    const seed = level.id * 1000 + qIdx
    let s = seed
    const random = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]]
    }
    return indexed
  }, [level.id, qIdx, isAr, q])

  const choose = (originalIdx) => {
    if (revealed) return
    setSelected(originalIdx)
    setRevealed(true)
    if (originalIdx === q.correctIndex) setScore((s) => s + 1)
  }

  const next = () => {
    if (qIdx + 1 >= total) {
      const finalScore = score // score already includes current correct
      setFinished(true)
      onComplete(level, finalScore)
      return
    }
    setQIdx((i) => i + 1)
    setSelected(null)
    setRevealed(false)
  }

  const retry = () => {
    setQIdx(0)
    setSelected(null)
    setRevealed(false)
    setScore(0)
    setFinished(false)
  }

  const allCorrect = score === total

  return (
    <Modal open onClose={onClose} title={`${t('level')} ${level.id} — ${levelTitle}`} size="md">
      {!finished ? (
        <div className="quiz-play" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.82rem', color: 'var(--text-soft)', fontWeight: 600 }}>
              <span>{t('question')} {qIdx + 1} {t('of')} {total}</span>
              <span style={{ color: accent }}>{difficultyLabel}</span>
            </div>
            <ProgressBar value={qIdx + (revealed ? 1 : 0)} max={total} showValue={false} color={accent} />
          </div>

          <h3 dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.4, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {qText}
          </h3>

          <div className="quiz-play__options" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {shuffledOptions.map((opt, displayIdx) => {
              const idx = opt.originalIndex
              const isCorrect = idx === q.correctIndex
              const isSelected = idx === selected
              let style = {
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                background: 'var(--surface-2)',
                color: 'var(--text)',
                cursor: revealed ? 'default' : 'pointer',
                textAlign: 'start',
                fontSize: '0.95rem',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transition: 'all var(--transition)',
                width: '100%',
                ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
              }
              if (revealed && isCorrect) {
                style = { ...style, borderColor: '#16a34a', background: 'color-mix(in srgb, #16a34a 14%, transparent)', color: '#15803d', fontWeight: 600 }
              } else if (revealed && isSelected && !isCorrect) {
                style = { ...style, borderColor: '#ef4444', background: 'color-mix(in srgb, #ef4444 14%, transparent)', color: '#b91c1c', fontWeight: 600 }
              } else if (!revealed) {
                style = { ...style, cursor: 'pointer' }
              }
              return (
                <motion.button
                  key={idx}
                  type="button"
                  onClick={() => choose(idx)}
                  whileTap={revealed ? undefined : { scale: 0.98 }}
                  style={style}
                  dir={isAr ? 'rtl' : 'ltr'}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      border: '1px solid currentColor',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {String.fromCharCode(65 + displayIdx)}
                  </span>
                  <span style={{ flex: 1 }}>{opt.text}</span>
                  {revealed && isCorrect && <Icon name="Check" size={18} />}
                  {revealed && isSelected && !isCorrect && <Icon name="X" size={18} />}
                </motion.button>
              )
            })}
          </div>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="quiz-play__expl"
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  borderInlineStart: `3px solid ${selected === q.correctIndex ? '#16a34a' : '#ef4444'}`,
                }}
              >
                <div className="detail-label" style={{ marginBottom: 4, color: selected === q.correctIndex ? '#16a34a' : '#ef4444' }}>
                  <Icon name={selected === q.correctIndex ? 'CheckCircle2' : 'XCircle'} size={14} />
                  {' '}{selected === q.correctIndex ? t('correct') : t('incorrect')}
                </div>
                <p dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                  {qExplanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
            <button className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button>
            <button
              className="btn btn-primary"
              onClick={next}
              disabled={!revealed}
              style={{ minWidth: 120 }}
            >
              {qIdx + 1 >= total ? t('finish') : t('next')} <Icon name={qIdx + 1 >= total ? 'Check' : 'ArrowRight'} size={16} />
            </button>
          </div>
        </div>
      ) : (
        <QuizResult score={score} total={total} xp={level.xp} allCorrect={allCorrect} onRetry={retry} onClose={onClose} t={t} isAr={isAr} />
      )}
    </Modal>
  )
}

function QuizResult({ score, total, xp, allCorrect, onRetry, onClose, t, isAr }) {
  const pct = Math.round((score / total) * 100)
  const resultMsg = isAr
    ? (allCorrect ? 'ممتاز! كل الإجابات صحيحة.' : pct >= 60 ? 'أحسنت، واصل التقدّم!' : 'واصل التدرّب — كل جهد يُحتسب.')
    : (allCorrect ? 'Perfect! All answers correct.' : pct >= 60 ? 'Well done, keep going!' : 'Keep practising — every effort counts.')
  return (
    <motion.div
      className="quiz-result"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: '8px 4px', textAlign: 'center' }}
    >
      <span
        style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: allCorrect ? 'color-mix(in srgb, #d4af37 18%, transparent)' : 'var(--primary-soft)',
          color: allCorrect ? '#d4af37' : 'var(--primary)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: allCorrect ? '0 0 22px color-mix(in srgb, #d4af37 50%, transparent)' : 'none',
        }}
      >
        <Icon name={allCorrect ? 'Trophy' : pct >= 60 ? 'Award' : 'Heart'} size={36} />
      </span>
      <div>
        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text)' }}>
          {t('yourScore')}: {score} / {total}
        </div>
        <div className="muted" dir={isAr ? 'rtl' : 'ltr'} style={{ fontSize: '0.85rem', marginTop: 4, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
          {resultMsg}
        </div>
      </div>
      <div
        className="badge"
        style={{
          background: 'var(--primary-soft)',
          color: 'var(--primary)',
          fontSize: '0.85rem',
          padding: '6px 12px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Icon name="Zap" size={14} /> +{xp} {t('xp')}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
        <button className="btn btn-ghost" onClick={onRetry}>
          <Icon name="RotateCcw" size={16} /> {t('retry')}
        </button>
        <button className="btn btn-primary" onClick={onClose}>
          <Icon name="Check" size={16} /> {t('completed')}
        </button>
      </div>
    </motion.div>
  )
}
