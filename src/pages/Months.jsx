import { motion } from 'framer-motion'
import { months } from '../data/months.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'

export default function MonthsPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  return (
    <div className="page">
      <PageHeader title={t('months')} subtitle={t('monthsSub')} icon="CalendarDays" />
      <p className="muted intro-note" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{t('monthsIntro')}</p>
      <div className="months-grid">
        {months.map((m, i) => {
          const sig = isAr ? (m.significanceAr || m.significance) : m.significance
          const events = isAr ? (m.eventsAr || m.events) : m.events
          const englishLabel = isAr ? (m.englishNameAr || m.arabicName) : m.englishName
          return (
          <motion.div key={m.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }}>
            <Card className="month-card">
              <div className="month-num">{m.number}</div>
              <ArabicText size="lg">{m.arabicName}</ArabicText>
              <div className="month-en">{englishLabel}</div>
              <p className="month-sig" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{sig}</p>
              {events && events !== '—' && (
                <div className="month-events" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
                  <Icon name="Star" size={13} />
                  <span>{events}</span>
                </div>
              )}
            </Card>
          </motion.div>
          )
        })}
      </div>
    </div>
  )
}
