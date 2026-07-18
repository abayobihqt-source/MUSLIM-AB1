import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { prophets } from '../data/prophets.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function ProphetsPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return prophets
    return prophets.filter((p) =>
      [p.name, p.arabicName, p.era, p.biography, p.mainMessage].filter(Boolean).some((s) => s.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <div className="page">
      <PageHeader title={t('prophets')} subtitle={t('prophetsSub')} icon="Users" />
      <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="prophets-grid" style={{ marginTop: 16 }}>
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
              <Card className="prophet-card">
                <div className="prophet-head">
                  <ArabicText size="xl">{p.arabicName}</ArabicText>
                  <span className="badge" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? (p.eraAr || p.arabicName || p.era) : p.era}</span>
                </div>
                <h3 className="prophet-name" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? p.arabicName : p.name}</h3>
                <p className="prophet-bio" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? (p.biographyAr || p.biography) : p.biography}</p>
                <div className="prophet-msg" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                  <Icon name="MessageCircle" size={14} />
                  <span>{isAr ? (p.mainMessageAr || p.mainMessage) : p.mainMessage}</span>
                </div>
                <div className="prophet-lessons">
                  <div className="detail-label" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="GraduationCap" size={14} /> {t('historyLessons')}</div>
                  <ul className="point-list" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    {(isAr ? (p.lessonsAr || p.lessons) : p.lessons).map((l, idx) => <li key={idx}><Icon name="Check" size={12} /> {l}</li>)}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
