// Muslim — Islamic History list page
// Premium grid of Seerah & Caliphate articles with search + category tabs.

import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { islamicHistory } from '../data/islamicHistory.js'
import { useLang } from '../context/LanguageContext.jsx'
import { truncate } from '../utils/helpers.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Tabs from '../components/Tabs.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function HistoryPage() {
  const navigate = useNavigate()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState('all')

  // Build the "All + unique categories" tab list once.
  const categories = useMemo(
    () => [...new Set(islamicHistory.map((h) => h.category))],
    []
  )
  // Build a lookup of category -> Arabic category name from the data itself.
  const categoryArMap = useMemo(() => {
    const m = {}
    islamicHistory.forEach((h) => { if (h.category && h.categoryAr) m[h.category] = h.categoryAr })
    return m
  }, [])
  const tabs = useMemo(
    () => [
      { id: 'all', label: t('all'), icon: 'LayoutGrid' },
      ...categories.map((c) => ({ id: c, label: isAr ? (categoryArMap[c] || c) : c, icon: 'Landmark' })),
    ],
    [categories, t, isAr, categoryArMap]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = islamicHistory
    if (activeCat !== 'all') list = list.filter((h) => h.category === activeCat)
    if (q) {
      list = list.filter((h) =>
        [h.title, h.arabicTitle, h.summary, h.category]
          .filter(Boolean)
          .some((s) => s.toLowerCase().includes(q))
      )
    }
    return list
  }, [activeCat, query])

  return (
    <div className="page">
      <PageHeader title={t('history')} subtitle={t('historySub')} icon="Landmark" />

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />

      <div style={{ marginTop: 12 }}>
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={t('searchPlaceholder')}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="SearchX"
          title={t('noResults')}
          message={t('noResultsMsg')}
        />
      ) : (
        <div className="grid-cards history-grid" style={{ marginTop: 16 }}>
          {filtered.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.35), duration: 0.35, ease: 'easeOut' }}
            >
              <Card
                className="history-card"
                onClick={() => navigate(`/history/${h.id}`)}
                style={{
                  borderTop: `3px solid ${h.color || 'var(--primary)'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  height: '100%',
                }}
              >
                <div
                  className="history-card__head"
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                >
                  <span
                    className="history-card__icon"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 44,
                      height: 44,
                      borderRadius: 'var(--radius-md)',
                      background: `color-mix(in srgb, ${h.color || 'var(--primary)'} 16%, transparent)`,
                      color: h.color || 'var(--primary)',
                      flexShrink: 0,
                    }}
                  >
                    <Icon name={h.icon || 'Landmark'} size={22} />
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    {isAr ? (
                      <>
                        <ArabicText size="sm" className="history-card__title history-card__arabic" styleOverride={{ margin: 0, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3 }}>
                          {h.titleAr || h.arabicTitle || h.title}
                        </ArabicText>
                        <div className="muted" style={{ fontSize: '0.8rem', marginTop: 2, lineHeight: 1.3 }}>
                          {h.title}
                        </div>
                      </>
                    ) : (
                      <>
                        <h3
                          className="history-card__title"
                          style={{
                            margin: 0,
                            fontSize: '1.05rem',
                            fontWeight: 700,
                            color: 'var(--text)',
                            lineHeight: 1.3,
                          }}
                        >
                          {h.title}
                        </h3>
                        <ArabicText size="sm" className="history-card__arabic">
                          {h.arabicTitle}
                        </ArabicText>
                      </>
                    )}
                  </div>
                </div>

                <p
                  className="history-card__summary"
                  dir={isAr ? 'rtl' : 'ltr'}
                  style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    color: 'var(--text-soft)',
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
                  }}
                >
                  {truncate(isAr ? (h.summaryAr || h.arabicSummary || h.summary) : h.summary, 160)}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <span
                    className="badge badge-cat history-card__cat"
                    dir={isAr ? 'rtl' : 'ltr'}
                    style={{
                      background: `color-mix(in srgb, ${h.color || 'var(--primary)'} 14%, transparent)`,
                      color: h.color || 'var(--primary)',
                      textTransform: 'capitalize',
                      ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
                    }}
                  >
                    <Icon name="Tag" size={12} /> {isAr ? (h.categoryAr || h.category) : h.category}
                  </span>
                  <span className="muted" style={{ fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Icon name="ArrowRight" size={14} /> {t('read')}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
