import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { adhkar } from '../data/adhkar.js'
import { hadith } from '../data/hadith.js'
import { dua } from '../data/dua.js'
import { articles } from '../data/articles.js'
import { names } from '../data/names.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Tabs from '../components/Tabs.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

const TABS = [
  { id: 'adhkar', labelKey: 'adhkar', icon: 'BookOpen' },
  { id: 'hadith', labelKey: 'hadithPage', icon: 'ScrollText' },
  { id: 'dua', labelKey: 'duaPage', icon: 'HandHeart' },
  { id: 'articles', labelKey: 'articles', icon: 'Newspaper' },
  { id: 'names', labelKey: 'names', icon: 'Sparkles' }
]

export default function FavoritesPage() {
  const { getFavorites, favoritesCount } = useApp()
  const navigate = useNavigate()
  const { t } = useLang()
  const [active, setActive] = useState('adhkar')

  const counts = {
    adhkar: getFavorites('adhkar').length,
    hadith: getFavorites('hadith').length,
    dua: getFavorites('dua').length,
    articles: getFavorites('articles').length,
    names: getFavorites('names').length
  }

  const renderList = () => {
    const ids = getFavorites(active)
    if (ids.length === 0) {
      return <EmptyState icon="Heart" title={t('noFavoritesYet')} message={t('noFavoritesMsg')} />
    }
    if (active === 'adhkar') {
      return ids.map((id) => {
        const item = adhkar.find((a) => a.id === id)
        if (!item) return null
        return (
          <Card key={id} className="fav-item" onClick={() => navigate('/adhkar')}>
            <ArabicText size="md">{item.arabic}</ArabicText>
            <p className="translation">{truncate(item.translation, 80)}</p>
            <div className="fav-foot"><span className="muted">{item.category}</span><FavoriteButton type="adhkar" id={id} size={18} /></div>
          </Card>
        )
      })
    }
    if (active === 'hadith') {
      return ids.map((id) => {
        const item = hadith.find((h) => h.id === id)
        if (!item) return null
        return (
          <Card key={id} className="fav-item" onClick={() => navigate('/hadith')}>
            <ArabicText size="md">{item.arabic}</ArabicText>
            <p className="translation">{truncate(item.translation, 90)}</p>
            <div className="fav-foot"><span className="muted">{item.narrator}</span><FavoriteButton type="hadith" id={id} size={18} /></div>
          </Card>
        )
      })
    }
    if (active === 'dua') {
      return ids.map((id) => {
        const item = dua.find((d) => d.id === id)
        if (!item) return null
        return (
          <Card key={id} className="fav-item" onClick={() => navigate('/dua')}>
            <ArabicText size="md">{item.arabic}</ArabicText>
            <p className="translation">{truncate(item.translation, 90)}</p>
            <div className="fav-foot"><span className="muted">{item.category}</span><FavoriteButton type="dua" id={id} size={18} /></div>
          </Card>
        )
      })
    }
    if (active === 'articles') {
      return ids.map((id) => {
        const item = articles.find((a) => a.id === id)
        if (!item) return null
        return (
          <Card key={id} className="fav-item" onClick={() => navigate(`/articles/${id}`)}>
            <h3 className="article-title">{item.title}</h3>
            <p className="article-excerpt">{truncate(item.excerpt, 100)}</p>
            <div className="fav-foot"><span className="muted"><Icon name="Clock" size={13} /> {item.readTime} {t('min')}</span><FavoriteButton type="articles" id={id} size={18} /></div>
          </Card>
        )
      })
    }
    if (active === 'names') {
      return ids.map((id) => {
        const item = names.find((n) => n.id === id)
        if (!item) return null
        return (
          <Card key={id} className="fav-item name-fav">
            <div className="name-fav-body" onClick={() => navigate('/names')}>
              <ArabicText size="lg">{item.arabic}</ArabicText>
              <div className="name-en">{item.english}</div>
              <div className="name-meaning">{item.meaning}</div>
            </div>
            <FavoriteButton type="names" id={id} size={18} />
          </Card>
        )
      })
    }
    return null
  }

  return (
    <div className="page">
      <PageHeader title={t('favorites')} subtitle={`${favoritesCount} ${t('favoritesSub')}`} icon="Heart" />
      <Tabs tabs={TABS.map((tab) => ({ ...tab, label: `${t(tab.labelKey)} (${counts[tab.id]})` }))} active={active} onChange={setActive} />
      <motion.div className="list-stack" style={{ marginTop: 16 }} key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {renderList()}
      </motion.div>
    </div>
  )
}

function truncate(s, n) {
  if (!s) return ''
  return s.length > n ? s.slice(0, n) + '…' : s
}
