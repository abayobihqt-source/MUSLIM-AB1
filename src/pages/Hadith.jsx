import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { getDailyItem } from '../utils/helpers.js'
import { hadith } from '../data/hadith.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function HadithPage() {
  const { isFavorite, markRead, progress } = useApp()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState({}) // id -> bool

  const hadithOfTheDay = useMemo(() => getDailyItem(hadith), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return hadith
    return hadith.filter((h) =>
      [h.arabic, h.translation, h.narrator, h.source, h.book, h.chapter, String(h.number)]
        .filter(Boolean)
        .some((s) => s.toLowerCase().includes(q))
    )
  }, [query])

  const readCount = (progress.hadithRead || []).length

  const toggleExpand = (id) => {
    setExpanded((p) => ({ ...p, [id]: !p[id] }))
    if (!expanded[id]) markRead('hadith', id)
  }

  return (
    <div className="page">
      <PageHeader title={t('hadithPage')} subtitle={t('hadithSub')} icon="ScrollText"
        action={<span className="badge">{readCount} / {hadith.length} {t('read')}</span>} />

      <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />

      {/* Hadith of the Day */}
      <Card className="highlight-card" style={{ marginTop: 16 }}>
        <div className="highlight-tag"><Icon name="Sun" size={14} /> {t('hadithOfTheDay')}</div>
        <HadithBody item={hadithOfTheDay} expanded={!!expanded[hadithOfTheDay.id]} onToggle={() => toggleExpand(hadithOfTheDay.id)} isFav={isFavorite('hadith', hadithOfTheDay.id)} isAr={isAr} t={t} />
      </Card>

      <div className="section-divider"><span>{t('hadithPage')}</span></div>

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="list-stack">
          {filtered.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
            >
              <Card>
                <HadithBody item={h} expanded={!!expanded[h.id]} onToggle={() => toggleExpand(h.id)} isFav={isFavorite('hadith', h.id)} isAr={isAr} t={t} />
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

function HadithBody({ item, expanded, onToggle, isFav, isAr, t }) {
  return (
    <div className="hadith-body">
      <div className="hadith-meta-top">
        <span className="badge badge-num">#{item.id}</span>
        <span className="badge badge-auth">{item.authenticity}</span>
        <div className="hadith-actions">
          <FavoriteButton type="hadith" id={item.id} />
          <ShareButton text={`${item.arabic}\n\n${item.translation}\n\n— ${item.narrator}, ${item.source}`} />
        </div>
      </div>

      <ArabicText size="lg">{item.arabic}</ArabicText>
      <p className="translation" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{item.translation}</p>

      <div className="hadith-meta" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
        <span><Icon name="User" size={13} /> {item.narrator}</span>
        <span><Icon name="BookMarked" size={13} /> {item.book}</span>
        <span><Icon name="Hash" size={13} /> {item.chapter} • {item.number}</span>
      </div>

      <button className="btn btn-ghost btn-sm expand-btn" onClick={onToggle} dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
        <Icon name={expanded ? 'ChevronUp' : 'ChevronDown'} size={15} />
        {expanded ? t('showLess') : t('explanationLessonsBenefits')}
      </button>

      {expanded && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="hadith-detail">
          <DetailBlock label={t('quizExplanation')} text={item.explanation} icon="BookOpen" isAr={isAr} />
          <DetailBlock label={t('historyLessons')} text={item.lessons} icon="GraduationCap" isAr={isAr} />
          <DetailBlock label={t('benefits')} text={item.benefits} icon="Sparkles" isAr={isAr} />
        </motion.div>
      )}
    </div>
  )
}

function DetailBlock({ label, text, icon, isAr }) {
  return (
    <div className="detail-block">
      <div className="detail-label" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name={icon} size={14} /> {label}</div>
      <p className="detail-text" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{text}</p>
    </div>
  )
}
