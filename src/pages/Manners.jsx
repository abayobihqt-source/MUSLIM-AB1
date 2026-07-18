import { motion } from 'framer-motion'
import { manners } from '../data/manners.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Icon from '../components/Icon.jsx'

export default function MannersPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  return (
    <div className="page">
      <PageHeader title={t('manners')} subtitle={t('mannersSub')} icon="HeartHandshake" />
      <div className="list-stack">
        {manners.map((m, i) => {
          const topic = isAr ? (m.topicAr || m.topic) : m.topic
          const desc = isAr ? (m.descriptionAr || m.description) : m.description
          const points = isAr ? (m.pointsAr || m.points) : m.points
          return (
          <motion.div key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.3) }}>
            <Card>
              <div className="manners-head">
                <span className="manners-ic"><Icon name={m.icon} size={22} /></span>
                <h3 className="manners-topic" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{topic}</h3>
              </div>
              <p className="manners-desc" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{desc}</p>
              <ul className="manners-points">
                {points.map((p, idx) => (
                  <li key={idx} dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                    <span className="point-bullet"><Icon name="Check" size={12} /></span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
          )
        })}
      </div>
    </div>
  )
}
