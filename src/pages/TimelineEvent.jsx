// Muslim — Timeline Event detail page
// Shows full story, significance, and prev/next navigation for a timeline entry.

import { useMemo, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { timelineEvents } from '../data/timeline.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ShareButton from '../components/ShareButton.jsx'

export default function TimelineEventPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const { markTimelineVisited } = useApp()

  const { item, prev, next } = useMemo(() => {
    const byYear = (e) => {
      const m = String(e.year || '').match(/(\d{3,4})/)
      return m ? Number(m[1]) : 9999
    }
    const sorted = [...timelineEvents].sort((a, b) => byYear(a) - byYear(b))
    const idx = sorted.findIndex((e) => e.id === id)
    return {
      item: idx >= 0 ? sorted[idx] : null,
      prev: idx > 0 ? sorted[idx - 1] : null,
      next: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
    }
  }, [id])

  useEffect(() => { if (id) markTimelineVisited(id) }, [id, markTimelineVisited])

  if (!item) {
    return (
      <div className="page">
        <EmptyState
          icon="FileQuestion"
          title={t('noResults')}
          message={t('noResultsMsg')}
          action={
            <button className="btn btn-primary" onClick={() => navigate('/timeline')}>
              <Icon name="ArrowLeft" size={16} /> {t('timeline')}
            </button>
          }
        />
      </div>
    )
  }

  const accent = item.color || 'var(--primary)'
  const fullStorySource = isAr ? (item.fullStoryAr || item.arabicFullStory || item.fullStory) : (item.fullStory || item.details)
  const details = (fullStorySource || '').split(/\n\n+/).filter(Boolean)
  const summaryText = isAr ? (item.shortDescriptionAr || item.arabicShortDescription || item.shortDescription) : (item.shortDescription || item.summary)
  const significanceText = isAr ? (item.significanceAr || item.arabicSignificance || item.significance) : item.significance
  const titleText = isAr ? (item.titleAr || item.arabicTitle || item.title) : item.title
  const shareText = isAr
    ? `${item.titleAr || item.arabicTitle || item.title}\n${item.title}\n\n${item.shortDescriptionAr || item.arabicShortDescription || item.shortDescription || item.summary || ''}`
    : `${item.title}\n${item.arabicTitle}\n\n${item.shortDescription || item.summary || ''}`

  return (
    <motion.div
      className="page timeline-event-detail"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <button
        className="btn btn-ghost btn-sm"
        onClick={() => navigate('/timeline')}
        style={{ marginBottom: 12 }}
      >
        <Icon name="ArrowLeft" size={16} /> {t('back')}
      </button>

      {/* Header */}
      <Card
        className="timeline-event-detail__hero"
        style={{
          borderTop: `4px solid ${accent}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 'var(--radius-md)',
              background: `color-mix(in srgb, ${accent} 18%, transparent)`,
              color: accent,
              flexShrink: 0,
            }}
          >
            <Icon name={item.icon || 'Clock'} size={28} />
          </span>
          <ShareButton text={shareText} title="AB1 Muslim" size={20} />
        </div>

        <div
          className="timeline-event-detail__year"
          style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            color: accent,
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          }}
        >
          {item.dateLabel || item.year}
        </div>
        {item.yearHijri && (
          <span
            className="badge"
            style={{
              background: `color-mix(in srgb, ${accent} 16%, transparent)`,
              color: accent,
              alignSelf: 'flex-start',
            }}
          >
            <Icon name="Moon" size={12} /> {item.yearHijri}
          </span>
        )}
        <h1
          className="timeline-event-detail__title"
          dir={isAr ? 'rtl' : 'ltr'}
          style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1.25, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
        >
          {titleText}
        </h1>
        {isAr ? (
          <div className="muted" dir="ltr" style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>
            {item.title}
          </div>
        ) : (
          <ArabicText size="xl" className="timeline-event-detail__arabic">
            {item.arabicTitle}
          </ArabicText>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-cat" style={{ textTransform: 'capitalize' }}>
            <Icon name="Tag" size={12} /> {item.category}
          </span>
          {item.location && (
            <span className="badge badge-soft" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
              <Icon name="MapPin" size={12} /> {isAr ? (item.arabicLocation || item.location) : item.location}
            </span>
          )}
        </div>
      </Card>

      {/* Summary */}
      {summaryText && (
        <Card className="timeline-event-detail__summary" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 8 }}>
            <Icon name="AlignLeft" size={14} /> {t('historySummary')}
          </div>
          <p dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.7, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {summaryText}
          </p>
        </Card>
      )}

      {/* Full details */}
      {details.length > 0 && (
        <Card className="timeline-event-detail__story" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 12 }}>
            <Icon name="BookOpen" size={14} /> {t('historyStory')}
          </div>
          <div className="reader-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {details.map((p, i) => (
              <p key={i} dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.8, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                {p}
              </p>
            ))}
          </div>
        </Card>
      )}

      {/* Significance */}
      {significanceText && (
        <Card
          className="timeline-event-detail__significance"
          style={{
            marginTop: 16,
            borderInlineStart: `3px solid ${accent}`,
          }}
        >
          <div className="detail-label" style={{ marginBottom: 8 }}>
            <Icon name="Sparkles" size={14} /> {t('timelineSignificance')}
          </div>
          <p dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.7, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {significanceText}
          </p>
        </Card>
      )}

      {/* Prev / Next nav */}
      <div
        className="timeline-event-detail__nav"
        style={{
          marginTop: 18,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
        }}
      >
        <Card
          onClick={prev ? () => navigate(`/timeline/${prev.id}`) : undefined}
          className="timeline-event-detail__nav-card"
          style={{
            padding: 14,
            cursor: prev ? 'pointer' : 'default',
            opacity: prev ? 1 : 0.45,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            minHeight: 64,
            justifyContent: 'center',
          }}
        >
          <span className="muted" style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name={isAr ? 'ChevronRight' : 'ChevronLeft'} size={14} /> {t('timelinePrev')}
          </span>
          <span dir={isAr ? 'rtl' : 'ltr'} style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {prev ? (isAr ? (prev.titleAr || prev.arabicTitle || prev.title) : prev.title) : '—'}
          </span>
          {prev && (
            <span className="muted" style={{ fontSize: '0.75rem' }}>
              {prev.dateLabel || prev.year}
            </span>
          )}
        </Card>
        <Card
          onClick={next ? () => navigate(`/timeline/${next.id}`) : undefined}
          className="timeline-event-detail__nav-card"
          style={{
            padding: 14,
            cursor: next ? 'pointer' : 'default',
            opacity: next ? 1 : 0.45,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            textAlign: 'end',
            minHeight: 64,
            justifyContent: 'center',
          }}
        >
          <span className="muted" style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
            {t('timelineNext')} <Icon name={isAr ? 'ChevronLeft' : 'ChevronRight'} size={14} />
          </span>
          <span dir={isAr ? 'rtl' : 'ltr'} style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {next ? (isAr ? (next.titleAr || next.arabicTitle || next.title) : next.title) : '—'}
          </span>
          {next && (
            <span className="muted" style={{ fontSize: '0.75rem' }}>
              {next.dateLabel || next.year}
            </span>
          )}
        </Card>
      </div>
    </motion.div>
  )
}
