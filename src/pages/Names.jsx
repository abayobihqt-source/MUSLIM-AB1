import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { names } from '../data/names.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function NamesPage() {
  const { isFavorite, getFavorites, markNameViewed, progress } = useApp()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [favOnly, setFavOnly] = useState(false)
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const favSet = new Set(getFavorites('names'))
    return names.filter((n) => {
      if (favOnly && !favSet.has(n.id)) return false
      if (!q) return true
      return [n.english, n.transliteration, n.meaning, n.arabic].filter(Boolean).some((s) => s.toLowerCase().includes(q))
    })
  }, [query, favOnly, getFavorites])

  const viewedCount = (progress.namesViewed || []).length

  const openName = (n) => {
    setActive(n)
    markNameViewed(n.id)
  }

  return (
    <div className="page">
      <PageHeader
        title={t('namesPage')}
        subtitle={t('namesSub') + ' — أَسْمَاءُ اللَّهِ الْحُسْنَىٰ'}
        icon="Sparkles"
        action={<span className="badge">{viewedCount} / 99 {t('viewed')}</span>}
      />

      <div className="names-controls">
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />
        <button className={`btn btn-ghost btn-sm ${favOnly ? 'active' : ''}`} onClick={() => setFavOnly((v) => !v)}>
          <Icon name="Heart" size={16} /> {t('favorite')}
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="names-grid">
          {filtered.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(i * 0.02, 0.4) }}
            >
              <Card className="name-card" onClick={() => openName(n)} style={{ cursor: 'pointer', textAlign: 'center' }}>
                <div className="name-number">{n.number}</div>
                <ArabicText size="xl" className="name-arabic">{n.arabic}</ArabicText>
                <div className="name-en">{n.english}</div>
                <div className="name-meaning">{isAr ? (n.meaningAr || n.meaning) : n.meaning}</div>
                <div className="name-actions" onClick={(e) => e.stopPropagation()}>
                  <FavoriteButton type="names" id={n.id} size={18} />
                  <ShareButton text={`${n.arabic} — ${n.english}: ${n.meaning}`} size={18} />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {active && (
          <Modal open onClose={() => setActive(null)} title={isAr ? active.arabic : active.english} size="md">
            <NameDetail item={active} isFav={isFavorite('names', active.id)} isAr={isAr} t={t} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function NameDetail({ item, isFav, isAr, t }) {
  return (
    <div className="name-detail">
      <div className="name-detail-arabic">
        <ArabicText size="2xl">{item.arabic}</ArabicText>
      </div>
      <div className="name-detail-en" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? item.arabic : item.english}</div>
      <div className="name-detail-meaning" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? (item.meaningAr || item.meaning) : item.meaning}</div>

      <DetailRow icon="BookOpen" label={t('quizExplanation')} text={isAr ? (item.explanationAr || item.explanation) : item.explanation} isAr={isAr} />
      <DetailRow icon="Lightbulb" label={t('reflection')} text={isAr ? (item.reflectionAr || item.reflection) : item.reflection} isAr={isAr} />

      <div className="name-detail-actions">
        <FavoriteButton type="names" id={item.id} size={20} />
        <ShareButton text={`${item.arabic} — ${item.english}: ${item.meaning}\n\n${item.explanation}`} />
      </div>
    </div>
  )
}

function DetailRow({ icon, label, text, isAr }) {
  return (
    <div className="detail-block">
      <div className="detail-label" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name={icon} size={14} /> {label}</div>
      <p className="detail-text" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{text}</p>
    </div>
  )
}
