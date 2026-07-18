import { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { articles, articleCategories } from '../data/articles.js'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Tabs from '../components/Tabs.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function ArticlesPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite } = useApp()
  const { t, lang } = useLang()
  const isAr = lang === 'ar'
  const [activeCat, setActiveCat] = useState('all')
  const [query, setQuery] = useState('')

  const selected = id ? articles.find((a) => a.id === id) : null

  const tabs = [
    { id: 'all', label: t('all'), icon: 'LayoutGrid' },
    ...articleCategories.map((c) => ({ id: c.id, label: isAr ? (c.nameAr || c.name) : c.name, icon: c.icon }))
  ]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = articles
    if (activeCat !== 'all') list = list.filter((a) => a.category === activeCat)
    if (q) {
      list = list.filter((a) => {
        const title = isAr ? (a.titleAr || a.title) : a.title
        const excerpt = isAr ? (a.excerptAr || a.excerpt) : a.excerpt
        const content = isAr ? (a.contentAr || a.content) : a.content
        return [title, excerpt, content].filter(Boolean).some((s) => s.toLowerCase().includes(q))
      })
    }
    return list
  }, [activeCat, query, isAr])

  if (selected) return <ArticleReader article={selected} isFav={isFavorite('articles', selected.id)} onBack={() => navigate('/articles')} t={t} isAr={isAr} />

  return (
    <div className="page">
      <PageHeader title={t('articles')} subtitle={t('articlesSub')} icon="Newspaper" />
      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />
      <div style={{ marginTop: 12 }}><SearchBar value={query} onChange={setQuery} placeholder={t('searchArticles')} /></div>

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noArticlesFound')} message={t('noArticlesMsg')} />
      ) : (
        <div className="list-stack" style={{ marginTop: 16 }}>
          {filtered.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }}>
              <Card onClick={() => navigate(`/articles/${a.id}`)} style={{ cursor: 'pointer' }}>
                <div className="article-card">
                  <div className="article-cat" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    <Icon name={categoryIcon(a.category)} size={13} /> {categoryName(a.category, isAr)}
                  </div>
                  <h3 className="article-title" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    {isAr ? (a.titleAr || a.title) : a.title}
                  </h3>
                  <p className="article-excerpt" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    {isAr ? (a.excerptAr || a.excerpt) : a.excerpt}
                  </p>
                  <div className="article-foot">
                    <span className="muted"><Icon name="Clock" size={13} /> {a.readTime} {t('minRead')}</span>
                    <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', gap: 8 }}>
                      <FavoriteButton type="articles" id={a.id} size={18} />
                      <ShareButton text={`${isAr ? (a.titleAr || a.title) : a.title}\n\n${isAr ? (a.excerptAr || a.excerpt) : a.excerpt}`} size={18} />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )

  function categoryIcon(cat) {
    return (articleCategories.find((c) => c.id === cat) || {}).icon || 'Newspaper'
  }
  function categoryName(cat, ar) {
    const c = (articleCategories.find((c) => c.id === cat) || {})
    return ar ? (c.nameAr || c.name) : (c.name || cat)
  }
}

function ArticleReader({ article, isFav, onBack, t, isAr }) {
  // Use Arabic content when Arabic is selected; fall back to English if Arabic is missing
  const title = isAr ? (article.titleAr || article.title) : article.title
  const excerpt = isAr ? (article.excerptAr || article.excerpt) : article.excerpt
  const author = isAr ? (article.authorAr || article.author) : article.author
  const content = isAr ? (article.contentAr || article.content) : article.content
  const paragraphs = content.split(/\n\n+/)
  const arStyle = isAr ? { fontFamily: 'var(--font-arabic)' } : undefined
  const dir = isAr ? 'rtl' : 'ltr'

  return (
    <motion.div className="page article-reader" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <button className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 12 }}>
        <Icon name="ArrowLeft" size={16} /> {t('backToArticles')}
      </button>
      <Card>
        <div className="article-cat" dir={dir} style={arStyle}>
          <Icon name="Newspaper" size={13} /> {article.category}
        </div>
        <h1 className="reader-title" dir={dir} style={arStyle}>{title}</h1>
        <div className="reader-meta muted" dir={dir} style={arStyle}>
          <span><Icon name="Clock" size={13} /> {article.readTime} {t('minRead')}</span>
          <span>•</span>
          <span>{author}</span>
        </div>
        <div className="reader-actions">
          <FavoriteButton type="articles" id={article.id} />
          <ShareButton text={`${title}\n\n${content}`} />
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div className="reader-body" dir={dir} style={arStyle}>
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Card>
    </motion.div>
  )
}
