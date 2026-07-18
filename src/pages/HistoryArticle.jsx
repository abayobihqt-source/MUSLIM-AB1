// Muslim — Islamic History article detail page
// Renders the timeline, story, lessons, and references for a single entry.

import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { islamicHistory } from '../data/islamicHistory.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ShareButton from '../components/ShareButton.jsx'

export default function HistoryArticlePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const { markHistoryRead } = useApp()

  const item = islamicHistory.find((h) => h.id === id)

  useEffect(() => { if (id) markHistoryRead(id) }, [id, markHistoryRead])

  if (!item) {
    return (
      <div className="page">
        <EmptyState
          icon="FileQuestion"
          title={t('noResults')}
          message={t('noResultsMsg')}
          action={
            <button className="btn btn-primary" onClick={() => navigate('/history')}>
              <Icon name="ArrowLeft" size={16} /> {t('history')}
            </button>
          }
        />
      </div>
    )
  }

  const accent = item.color || 'var(--primary)'
  const storySource = isAr ? (item.storyAr || item.arabicStory || item.story) : item.story
  const storyParagraphs = (storySource || '').split(/\n\n+/).filter(Boolean)
  const lessonsArr = isAr ? (item.lessonsAr || item.arabicLessons || item.lessons) : item.lessons
  const refsArr = isAr ? (item.referencesAr || item.arabicReferences || item.references) : item.references
  const titleText = isAr ? (item.titleAr || item.arabicTitle || item.title) : item.title
  const summaryText = isAr ? (item.summaryAr || item.arabicSummary || item.summary) : item.summary
  const categoryText = isAr ? (item.categoryAr || item.category) : item.category

  const shareText = isAr
    ? `${item.titleAr || item.arabicTitle || item.title}\n${item.title}\n\n${item.summaryAr || item.arabicSummary || item.summary}`
    : `${item.title}\n${item.arabicTitle}\n\n${item.summary}`

  return (
    <motion.div
      className="page history-article"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <button
        className="btn btn-ghost btn-sm"
        onClick={() => navigate('/history')}
        style={{ marginBottom: 12 }}
      >
        <Icon name="ArrowLeft" size={16} /> {t('back')}
      </button>

      {/* Hero header */}
      <Card
        className="history-article__hero"
        style={{
          borderTop: `4px solid ${accent}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, justifyContent: 'space-between' }}>
          <span
            className="history-article__icon"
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
            <Icon name={item.icon || 'Landmark'} size={28} />
          </span>
          <ShareButton text={shareText} title="AB1 Muslim" size={20} />
        </div>
        <h1
          className="history-article__title"
          dir={isAr ? 'rtl' : 'ltr'}
          style={{ margin: 0, fontSize: '1.7rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1.25, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
        >
          {titleText}
        </h1>
        {isAr ? (
          <div className="muted" dir="ltr" style={{ fontSize: '0.95rem', lineHeight: 1.4 }}>
            {item.title}
          </div>
        ) : (
          <ArabicText size="xl" className="history-article__arabic">
            {item.arabicTitle}
          </ArabicText>
        )}
        <span
          className="badge history-article__cat"
          dir={isAr ? 'rtl' : 'ltr'}
          style={{
            background: `color-mix(in srgb, ${accent} 16%, transparent)`,
            color: accent,
            alignSelf: 'flex-start',
            textTransform: 'capitalize',
            ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
          }}
        >
          <Icon name="Tag" size={12} /> {categoryText}
        </span>
      </Card>

      {/* Summary */}
      <Card className="history-article__summary" style={{ marginTop: 16 }}>
        <div className="detail-label" style={{ marginBottom: 8 }}>
          <Icon name="AlignLeft" size={14} /> {t('historySummary')}
        </div>
        <p dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.7, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
          {summaryText}
        </p>
      </Card>

      {/* Timeline */}
      {Array.isArray(item.timeline) && item.timeline.length > 0 && (
        <Card className="history-article__timeline" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 14 }}>
            <Icon name="Clock" size={14} /> {t('historyTimeline')}
          </div>
          <ol className="history-timeline" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {item.timeline.map((tl, i) => {
              const eventText = isAr ? (tl.eventAr || tl.event) : tl.event
              return (
              <motion.li
                key={i}
                className="history-timeline__item"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.25 }}
                style={{
                  position: 'relative',
                  paddingInlineStart: 22,
                  paddingBottom: i === item.timeline.length - 1 ? 0 : 18,
                }}
              >
                {/* vertical connector + dot */}
                <span
                  aria-hidden
                  style={{
                    position: 'absolute',
                    insetInlineStart: 4,
                    top: 6,
                    bottom: 0,
                    width: 2,
                    background: 'var(--border)',
                  }}
                />
                <span
                  aria-hidden
                  style={{
                    position: 'absolute',
                    insetInlineStart: 0,
                    top: 6,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: accent,
                    boxShadow: `0 0 0 4px color-mix(in srgb, ${accent} 18%, transparent)`,
                  }}
                />
                <div
                  className="history-timeline__year"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: accent,
                    marginBottom: 2,
                    display: 'flex',
                    gap: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <span>{tl.year}</span>
                  {tl.yearHijri && (
                    <span className="muted" style={{ color: 'var(--text-soft)', fontWeight: 600 }}>
                      • {tl.yearHijri}
                    </span>
                  )}
                </div>
                <div dir={isAr ? 'rtl' : 'ltr'} style={{ color: 'var(--text)', fontSize: '0.92rem', lineHeight: 1.55, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                  {eventText}
                </div>
              </motion.li>
              )
            })}
          </ol>
        </Card>
      )}

      {/* Full Story */}
      {storyParagraphs.length > 0 && (
        <Card className="history-article__story" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 12 }}>
            <Icon name="BookOpen" size={14} /> {t('historyStory')}
          </div>
          <div className="reader-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {storyParagraphs.map((p, i) => (
              <p key={i} dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.8, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                {p}
              </p>
            ))}
          </div>
        </Card>
      )}

      {/* Lessons */}
      {Array.isArray(lessonsArr) && lessonsArr.length > 0 && (
        <Card className="history-article__lessons" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 12 }}>
            <Icon name="GraduationCap" size={14} /> {t('historyLessons')}
          </div>
          <ul className="point-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {lessonsArr.map((l, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}
                style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '0.93rem', lineHeight: 1.55, color: 'var(--text)' }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: `color-mix(in srgb, ${accent} 18%, transparent)`,
                    color: accent,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 1,
                  }}
                >
                  <Icon name="Check" size={13} strokeWidth={3} />
                </span>
                <span dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{l}</span>
              </motion.li>
            ))}
          </ul>
        </Card>
      )}

      {/* References */}
      {Array.isArray(refsArr) && refsArr.length > 0 && (
        <Card className="history-article__refs" style={{ marginTop: 16 }}>
          <div className="detail-label" style={{ marginBottom: 12 }}>
            <Icon name="Library" size={14} /> {t('historyReferences')}
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {refsArr.map((r, i) => (
              <li
                key={i}
                dir={isAr ? 'rtl' : 'ltr'}
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                  fontSize: '0.88rem',
                  color: 'var(--text-soft)',
                  lineHeight: 1.5,
                  ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
                }}
              >
                <Icon name="BookMarked" size={14} style={{ flexShrink: 0, color: 'var(--primary)', marginTop: 2 }} />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </motion.div>
  )
}
