import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { randomItem } from '../utils/helpers.js'
import { adhkar } from '../data/adhkar.js'
import { hadith } from '../data/hadith.js'
import { dua } from '../data/dua.js'
import { names } from '../data/names.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import Icon from '../components/Icon.jsx'

const TYPES = [
  { id: 'hadith', labelKey: 'hadithPage', icon: 'ScrollText', type: 'hadith' },
  { id: 'dua', labelKey: 'duaPage', icon: 'HandHeart', type: 'dua' },
  { id: 'adhkar', labelKey: 'adhkar', icon: 'BookOpen', type: 'adhkar' },
  { id: 'names', labelKey: 'namesPage', icon: 'Sparkles', type: 'names' }
]

export default function InspirationPage() {
  const [active, setActive] = useState('hadith')
  const [item, setItem] = useState(() => randomItem(hadith))
  const [spin, setSpin] = useState(false)
  const { t } = useLang()

  const pick = (typeId) => {
    setActive(typeId)
    setSpin(true)
    const conf = TYPES.find((c) => c.id === typeId)
    let next
    if (conf.id === 'hadith') next = randomItem(hadith)
    else if (conf.id === 'dua') next = randomItem(dua)
    else if (conf.id === 'adhkar') next = randomItem(adhkar)
    else next = randomItem(names)
    setTimeout(() => {
      setItem(next)
      setSpin(false)
    }, 300)
  }

  const renderCard = () => {
    if (active === 'names') {
      return (
        <div className="insp-name">
          <ArabicText size="2xl">{item.arabic}</ArabicText>
          <div className="insp-name-en">{item.english}</div>
          <div className="insp-name-meaning">{item.meaning}</div>
          <p className="insp-name-expl">{item.explanation}</p>
          <div className="insp-actions">
            <FavoriteButton type="names" id={item.id} />
            <ShareButton text={`${item.arabic} — ${item.english}: ${item.meaning}`} />
          </div>
        </div>
      )
    }
    return (
      <div className="insp-item">
        <ArabicText size="lg">{item.arabic}</ArabicText>
        {item.transliteration && <p className="translit">{item.transliteration}</p>}
        <p className="translation">{item.translation}</p>
        <div className="insp-meta muted">
          {active === 'hadith' && <span>{item.narrator} • {item.source}</span>}
          {active === 'dua' && <span>{item.reference}</span>}
          {active === 'adhkar' && <span>{item.reference}</span>}
        </div>
        <div className="insp-actions">
          <FavoriteButton type={active} id={item.id} />
          <ShareButton text={`${item.arabic}\n\n${item.translation}\n\n${item.reference || item.source || ''}`} />
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHeader title={t('inspiration')} subtitle={t('inspirationSub')} icon="Sparkles" />

      <div className="insp-buttons">
        {TYPES.map((tOpt) => (
          <button key={tOpt.id} className={`insp-btn ${active === tOpt.id ? 'active' : ''}`} onClick={() => pick(tOpt.id)}>
            <Icon name={tOpt.icon} size={18} />
            <span>{t(tOpt.labelKey)}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={`${active}-${spin}`} initial={{ opacity: 0, y: 20, rotateX: -10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
          <Card className="insp-card">
            {spin ? (
              <div className="insp-spinning"><Icon name="Loader" size={32} /></div>
            ) : (
              renderCard()
            )}
          </Card>
        </motion.div>
      </AnimatePresence>

      <button className="btn btn-primary insp-reroll" onClick={() => pick(active)} disabled={spin}>
        <Icon name="RefreshCw" size={18} /> {t('surpriseMe')}
      </button>
    </div>
  )
}
