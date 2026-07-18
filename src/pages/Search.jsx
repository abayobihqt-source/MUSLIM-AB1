import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { adhkar } from '../data/adhkar.js'
import { hadith } from '../data/hadith.js'
import { dua } from '../data/dua.js'
import { articles } from '../data/articles.js'
import { names } from '../data/names.js'
import { glossary } from '../data/glossary.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { t } = useLang()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    const match = (s) => s && s.toLowerCase().includes(q)
    return {
      adhkar: adhkar.filter((a) => [a.arabic, a.transliteration, a.translation, a.reference].some(match)).slice(0, 5),
      hadith: hadith.filter((h) => [h.arabic, h.translation, h.narrator, h.source].some(match)).slice(0, 5),
      dua: dua.filter((d) => [d.arabic, d.transliteration, d.translation, d.reference].some(match)).slice(0, 5),
      articles: articles.filter((a) => [a.title, a.excerpt, a.content].some(match)).slice(0, 5),
      names: names.filter((n) => [n.english, n.transliteration, n.meaning, n.arabic].some(match)).slice(0, 5),
      glossary: glossary.filter((g) => [g.term, g.arabic, g.definition, g.explanation].some(match)).slice(0, 5)
    }
  }, [query])

  const totalCount = results ? Object.values(results).reduce((s, a) => s + a.length, 0) : 0

  return (
    <div className="page">
      <PageHeader title={t('search')} subtitle={t('searchSub')} icon="Search" />
      <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} autoFocus />

      {query && totalCount === 0 && (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')} />
      )}

      {results && (
        <div className="search-results">
          <Section title={t('adhkar')} icon="BookOpen" items={results.adhkar} onMore={() => navigate('/adhkar')} t={t}
            render={(a) => <ResultRow arabic={a.arabic} text={a.translation} sub={a.category} onClick={() => navigate('/adhkar')} />} />
          <Section title={t('hadithPage')} icon="ScrollText" items={results.hadith} onMore={() => navigate('/hadith')} t={t}
            render={(h) => <ResultRow arabic={h.arabic} text={h.translation} sub={h.narrator} onClick={() => navigate('/hadith')} />} />
          <Section title={t('duaPage')} icon="HandHeart" items={results.dua} onMore={() => navigate('/dua')} t={t}
            render={(d) => <ResultRow arabic={d.arabic} text={d.translation} sub={d.category} onClick={() => navigate('/dua')} />} />
          <Section title={t('namesPage')} icon="Sparkles" items={results.names} onMore={() => navigate('/names')} t={t}
            render={(n) => <ResultRow arabic={n.arabic} text={`${n.english} — ${n.meaning}`} sub={`#${n.number}`} onClick={() => navigate('/names')} />} />
          <Section title={t('articles')} icon="Newspaper" items={results.articles} onMore={() => navigate('/articles')} t={t}
            render={(a) => <ResultRow text={a.title} sub={a.excerpt} onClick={() => navigate(`/articles/${a.id}`)} />} />
          <Section title={t('glossary')} icon="BookMarked" items={results.glossary} onMore={() => navigate('/glossary')} t={t}
            render={(g) => <ResultRow arabic={g.arabic} text={g.term} sub={g.definition} onClick={() => navigate('/glossary')} />} />
        </div>
      )}
    </div>
  )
}

function Section({ title, icon, items, onMore, render, t }) {
  if (!items || items.length === 0) return null
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="search-section-head">
          <h3><Icon name={icon} size={16} /> {title} <span className="muted">({items.length})</span></h3>
          <button className="btn btn-ghost btn-sm" onClick={onMore}>{t('viewAll')} <Icon name="ArrowRight" size={14} /></button>
        </div>
        <div className="search-section-body">
          {items.map((it) => render(it))}
        </div>
      </Card>
    </motion.div>
  )
}

function ResultRow({ arabic, text, sub, onClick }) {
  return (
    <div className="result-row" onClick={onClick} style={{ cursor: 'pointer' }}>
      {arabic && <ArabicText size="sm">{arabic}</ArabicText>}
      {text && <div className="result-text">{text}</div>}
      {sub && <div className="result-sub muted">{sub}</div>}
    </div>
  )
}
