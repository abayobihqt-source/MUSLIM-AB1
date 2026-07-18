// Muslim — Interactive Timeline list page
// Vertical alternating timeline of major Islamic events with category tabs.

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { timelineEvents } from '../data/timeline.js'
import { useLang } from '../context/LanguageContext.jsx'
import { truncate } from '../utils/helpers.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Tabs from '../components/Tabs.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function TimelinePage() {
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [activeCat, setActiveCat] = useState('all')

  // Sort by year ascending (extract leading 4-digit year when possible).
  const sorted = useMemo(() => {
    const byYear = (e) => {
      const m = String(e.year || '').match(/(\d{3,4})/)
      return m ? Number(m[1]) : 9999
    }
    return [...timelineEvents].sort((a, b) => byYear(a) - byYear(b))
  }, [])

  const categories = useMemo(
    () => [...new Set(sorted.map((e) => e.category))],
    [sorted]
  )
  const tabs = useMemo(
    () => [
      { id: 'all', label: t('all'), icon: 'LayoutGrid' },
      ...categories.map((c) => ({ id: c, label: c, icon: 'Clock' })),
    ],
    [categories, t]
  )

  const filtered = useMemo(
    () => (activeCat === 'all' ? sorted : sorted.filter((e) => e.category === activeCat)),
    [activeCat, sorted]
  )

  return (
    <div className="page">
      <PageHeader title={t('timeline')} subtitle={t('timelineSub')} icon="Clock" />

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="timeline-list" style={{ marginTop: 18, position: 'relative' }}>
          {/* Central / leading rail */}
          <span
            aria-hidden
            style={{
              position: 'absolute',
              insetInlineStart: 19,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'var(--border)',
              zIndex: 0,
            }}
          />
          {filtered.map((e, i) => {
            const accent = e.color || 'var(--primary)'
            const summarySource = isAr ? (e.shortDescriptionAr || e.arabicShortDescription || e.shortDescription) : (e.shortDescription || e.summary)
            const summary = summarySource || e.summary || ''
            const titleText = isAr ? (e.titleAr || e.arabicTitle || e.title) : e.title
            return (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: isAr ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.3, ease: 'easeOut' }}
                className="timeline-list__row"
                style={{
                  position: 'relative',
                  display: 'flex',
                  gap: 14,
                  marginBottom: 14,
                  alignItems: 'stretch',
                  zIndex: 1,
                }}
              >
                {/* Dot */}
                <span
                  aria-hidden
                  style={{
                    position: 'relative',
                    flexShrink: 0,
                    width: 40,
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    paddingTop: 16,
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: accent,
                      boxShadow: `0 0 0 5px color-mix(in srgb, ${accent} 18%, transparent)`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                    }}
                  >
                    <Icon name={e.icon || 'Clock'} size={11} />
                  </span>
                </span>

                <Card
                  className="timeline-event"
                  onClick={() => navigate(`/timeline/${e.id}`)}
                  style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer' }}
                >
                  <div
                    className="timeline-event__top"
                    style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}
                  >
                    <span
                      className="badge timeline-event__year"
                      style={{
                        background: `color-mix(in srgb, ${accent} 18%, transparent)`,
                        color: accent,
                        fontWeight: 700,
                      }}
                    >
                      <Icon name="Calendar" size={12} /> {e.dateLabel || e.year}
                    </span>
                    {e.yearHijri && (
                      <span className="badge badge-soft timeline-event__hijri" style={{ textTransform: 'capitalize' }}>
                        {e.yearHijri}
                      </span>
                    )}
                    <span
                      className="badge badge-cat timeline-event__cat"
                      style={{ marginInlineStart: 'auto', textTransform: 'capitalize' }}
                    >
                      {e.category}
                    </span>
                  </div>
                  <h3
                    className="timeline-event__title"
                    dir={isAr ? 'rtl' : 'ltr'}
                    style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
                  >
                    {titleText}
                  </h3>
                  {isAr ? (
                    <div className="muted" dir="ltr" style={{ fontSize: '0.78rem', lineHeight: 1.3 }}>
                      {e.title}
                    </div>
                  ) : (
                    <ArabicText size="sm" className="timeline-event__arabic">
                      {e.arabicTitle}
                    </ArabicText>
                  )}
                  <p
                    className="timeline-event__summary"
                    dir={isAr ? 'rtl' : 'ltr'}
                    style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      color: 'var(--text-soft)',
                      lineHeight: 1.55,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
                    }}
                  >
                    {truncate(summary, 170)}
                  </p>
                  <div
                    className="timeline-event__foot"
                    style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: 2 }}
                  >
                    <span
                      className="muted"
                      style={{ fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: 4, color: accent }}
                    >
                      <Icon name={isAr ? 'ArrowLeft' : 'ArrowRight'} size={14} /> {t('read')}
                    </span>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
