import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { glossary } from '../data/glossary.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function GlossaryPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState({})

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return glossary
    return glossary.filter((g) =>
      [g.term, g.termAr, g.arabic, g.definition, g.definitionAr, g.explanation, g.explanationAr].filter(Boolean).some((s) => s.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <div className="page">
      <PageHeader title={t('glossary')} subtitle={t('glossarySub')} icon="BookMarked" />
      <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      ) : (
        <div className="list-stack" style={{ marginTop: 16 }}>
          {filtered.map((g, i) => {
            const term = isAr ? (g.termAr || g.term) : g.term
            const def = isAr ? (g.definitionAr || g.definition) : g.definition
            const expl = isAr ? (g.explanationAr || g.explanation) : g.explanation
            return (
            <motion.div key={g.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.02, 0.3) }}>
              <Card onClick={() => setExpanded((p) => ({ ...p, [g.id]: !p[g.id] }))} style={{ cursor: 'pointer' }}>
                <div className="glossary-row">
                  <div className="glossary-main">
                    <div className="glossary-term" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{term}</div>
                    <ArabicText size="md">{g.arabic}</ArabicText>
                  </div>
                  <Icon name={expanded[g.id] ? 'ChevronUp' : 'ChevronDown'} size={18} className="muted" />
                </div>
                <p className="glossary-def" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{def}</p>
                {expanded[g.id] && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glossary-expl" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    <Icon name="Info" size={13} />
                    <p>{expl}</p>
                  </motion.div>
                )}
              </Card>
            </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
