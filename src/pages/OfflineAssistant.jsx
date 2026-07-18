// Muslim — Offline Islamic Assistant page
// A large search over offlineKB. Falls back to an "Ask AI" CTA when no match.

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { offlineKB } from '../data/offlineKB.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

const CATEGORY_CHIPS = [
  { id: 'prayer', label: 'Prayer', labelAr: 'الصلاة', icon: 'HandHeart' },
  { id: 'wudu', label: 'Wudu', labelAr: 'الوضوء', icon: 'Droplets' },
  { id: 'fasting', label: 'Fasting', labelAr: 'الصيام', icon: 'Sun' },
  { id: 'zakat', label: 'Zakat', labelAr: 'الزكاة', icon: 'Coins' },
  { id: 'hajj', label: 'Hajj', labelAr: 'الحج', icon: 'Landmark' },
  { id: 'umrah', label: 'Umrah', labelAr: 'العمرة', icon: 'Moon' },
  { id: 'aqeedah', label: 'Aqeedah', labelAr: 'العقيدة', icon: 'Sparkles' },
  { id: 'prophets', label: 'Prophets', labelAr: 'الأنبياء', icon: 'Users' },
  { id: 'quran', label: 'Quran', labelAr: 'القرآن', icon: 'BookOpen' },
  { id: 'hadith', label: 'Hadith', labelAr: 'الحديث', icon: 'ScrollText' },
  { id: 'adhkar', label: 'Adhkar', labelAr: 'الأذكار', icon: 'Heart' },
  { id: 'manners', label: 'Manners', labelAr: 'الآداب', icon: 'Smile' },
  { id: 'ramadan', label: 'Ramadan', labelAr: 'رمضان', icon: 'Calendar' },
  { id: 'eid', label: 'Eid', labelAr: 'العيد', icon: 'Gift' },
  { id: 'history', label: 'History', labelAr: 'التاريخ', icon: 'Clock' },
  { id: 'pillars', label: 'Pillars', labelAr: 'الأركان', icon: 'Columns' },
  { id: 'iman', label: 'Iman', labelAr: 'الإيمان', icon: 'Star' },
  { id: 'names', label: 'Names of Allah', labelAr: 'أسماء الله', icon: 'Sparkles' },
  { id: 'worship', label: 'Worship', labelAr: 'العبادة', icon: 'Heart' },
]

// Map a category id to its localized display name (used for category badges on entries).
const CATEGORY_LABELS = CATEGORY_CHIPS.reduce((acc, c) => {
  acc[c.id] = { en: c.label, ar: c.labelAr }
  return acc
}, {})

export function categoryLabel(catId, isAr) {
  const entry = CATEGORY_LABELS[catId]
  if (!entry) return catId
  return isAr ? entry.ar : entry.en
}

export default function OfflineAssistantPage() {
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState(null) // category id filter (from chip tap)

  const searched = query.trim().length > 0 || activeCat !== null

  const results = useMemo(() => {
    // Category filter takes precedence when a chip is selected.
    if (activeCat !== null) {
      return offlineKB
        .filter((e) => e.category === activeCat)
        .slice(0, 30)
    }
    const q = query.trim().toLowerCase()
    if (!q) return []
    return offlineKB
      .filter((e) =>
        [e.question, e.arabicQuestion, e.answer, ...(e.keywords || [])]
          .filter(Boolean)
          .some((s) => s.toLowerCase().includes(q))
      )
      .slice(0, 30)
  }, [query, activeCat])

  const pickChip = (catId) => {
    // Toggle the chip off if tapped again.
    setQuery('')
    setActiveCat((prev) => (prev === catId ? null : catId))
  }

  const clearAll = () => {
    setQuery('')
    setActiveCat(null)
  }

  const askAI = () => {
    navigate('/ask-ai', { state: { initialMessage: query || '' } })
  }

  return (
    <div className="page">
      <PageHeader title={t('offlineAssistant')} subtitle={t('offlineSub')} icon="MessageCircle" />

      {/* Prominent search */}
      <div
        className="kb-search"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <SearchBar
          value={query}
          onChange={(v) => { setQuery(v); if (v) setActiveCat(null) }}
          placeholder={t('offlinePlaceholder')}
          autoFocus
        />

        {/* Category chips — visible when no search yet */}
        <AnimatePresence>
          {!searched && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={{ overflow: 'hidden' }}
            >
              <p className="muted" dir={isAr ? 'rtl' : 'ltr'} style={{ fontSize: '0.82rem', margin: '4px 0 8px', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                <Icon name="Lightbulb" size={13} style={{ verticalAlign: '-2px' }} /> {t('browseByTopic')}
              </p>
              <div
                className="kb-chips"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
              >
                {CATEGORY_CHIPS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="btn btn-soft"
                    onClick={() => pickChip(c.id)}
                    dir={isAr ? 'rtl' : 'ltr'}
                    aria-pressed={activeCat === c.id}
                    style={{
                      padding: '6px 12px',
                      fontSize: '0.85rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      textTransform: 'capitalize',
                      ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
                    }}
                  >
                    <Icon name={c.icon} size={14} /> {isAr ? c.labelAr : c.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active category banner — visible when a chip is selected */}
        <AnimatePresence>
          {activeCat !== null && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              dir={isAr ? 'rtl' : 'ltr'}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                fontSize: '0.85rem',
                fontWeight: 600,
                ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon name="Tag" size={13} /> {categoryLabel(activeCat, isAr)}
              </span>
              <button
                type="button"
                onClick={clearAll}
                aria-label={t('cancel')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--primary)',
                  cursor: 'pointer',
                  font: 'inherit',
                  fontWeight: 700,
                  padding: 0,
                }}
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results / Empty / Initial hint */}
      <div style={{ marginTop: 16 }}>
        {searched && results.length === 0 ? (
          <EmptyState
            icon="SearchX"
            title={t('noResults')}
            message={t('noResultsMsg')}
            action={
              <button className="btn btn-primary" onClick={askAI}>
                <Icon name="Sparkles" size={16} /> {t('askAIDetailed')}
              </button>
            }
          />
        ) : results.length > 0 ? (
          <div className="list-stack kb-results">
            {results.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.25 }}
              >
                <Card className="kb-entry" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="kb-entry__top" style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
                    <span
                      className="badge badge-cat"
                      dir={isAr ? 'rtl' : 'ltr'}
                      style={{ textTransform: 'capitalize', display: 'inline-flex', alignItems: 'center', gap: 4, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
                    >
                      <Icon name="Tag" size={11} /> {categoryLabel(e.category, isAr)}
                    </span>
                    <ShareAIButton onClick={askAI} label={t('askAIDetailed')} />
                  </div>

                  {isAr ? (
                    <>
                      <h3 dir="rtl" className="kb-entry__question" style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.45, fontFamily: 'var(--font-arabic)' }}>
                        {e.arabicQuestion || e.question}
                      </h3>
                      {e.question && (
                        <div className="muted" dir="ltr" style={{ fontSize: '0.82rem', lineHeight: 1.3 }}>
                          {e.question}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <h3 className="kb-entry__question" style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.35 }}>
                        {e.question}
                      </h3>
                      <ArabicText size="sm" className="kb-entry__arabic">
                        {e.arabicQuestion}
                      </ArabicText>
                    </>
                  )}
                  <p dir={isAr ? 'rtl' : 'ltr'} className="kb-entry__answer" style={{ margin: 0, lineHeight: 1.7, color: 'var(--text)', fontSize: '0.95rem', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                    {isAr ? (e.arabicAnswer || e.answer) : e.answer}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm kb-entry__ask"
                      onClick={askAI}
                      style={{ fontSize: '0.8rem' }}
                    >
                      <Icon name="Sparkles" size={14} /> {t('offlineAskAIMore')}
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function ShareAIButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4px 10px',
        borderRadius: 'var(--radius-pill)',
        background: 'var(--primary-soft)',
        color: 'var(--primary)',
        border: 'none',
        fontSize: '0.75rem',
        fontWeight: 700,
        cursor: 'pointer',
        gap: 4,
      }}
    >
      <Icon name="Sparkles" size={12} /> {label}
    </button>
  )
}
