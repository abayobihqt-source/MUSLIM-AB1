import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { gregorianToHijri, formatGregorian } from '../utils/date.js'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import { months as hijriMonths } from '../data/months.js'

const COUNTRIES = [
  'Algeria', 'Saudi Arabia', 'Egypt', 'Morocco', 'Tunisia', 'Turkey', 'Indonesia',
  'Malaysia', 'Pakistan', 'India', 'UAE', 'Qatar', 'Kuwait', 'Jordan', 'Iraq',
  'United Kingdom', 'United States', 'France', 'Germany', 'Canada', 'Australia',
  'Senegal', 'Nigeria', 'South Africa'
]

export default function CalendarPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [country, setCountry] = useState('Algeria')
  const [city, setCity] = useState('Algiers')
  const [offset, setOffset] = useState(0) // days offset to explore dates

  const date = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + offset)
    return d
  }, [offset])

  const hijri = useMemo(() => gregorianToHijri(date), [date])
  const greg = useMemo(() => formatGregorian(date), [date])
  const locale = isAr ? 'ar-EG' : 'en-US'
  const dayName = date.toLocaleDateString(locale, { weekday: 'long' })
  const monthInfo = hijriMonths.find((m) => m.number === hijri.month.number)
  const monthSig = isAr ? (monthInfo?.significanceAr || monthInfo?.significance) : monthInfo?.significance
  const monthEvents = isAr ? (monthInfo?.eventsAr || monthInfo?.events) : monthInfo?.events

  return (
    <div className="page">
      <PageHeader title={t('calendar')} subtitle={t('calendarSub')} icon="CalendarDays" />

      <Card className="calendar-hero">
        <div className="cal-day-name" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{dayName}</div>
        <motion.div key={hijri.day} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="cal-big-date">
          {hijri.day}
        </motion.div>
        <ArabicText size="xl">{hijri.month.ar}</ArabicText>
        <div className="cal-month-en">{hijri.month.en} {hijri.year} AH</div>
        <div className="cal-greg">{greg}</div>
      </Card>

      <Card className="cal-month-card">
        <div className="cal-month-head">
          <h3 dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{isAr ? (monthInfo?.arabicName || hijri.month.en) : hijri.month.en}</h3>
          <ArabicText size="md">{hijri.month.ar}</ArabicText>
        </div>
        <p className="muted" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{monthSig}</p>
        {monthEvents && monthEvents !== '—' && (
          <div className="month-events" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="Star" size={13} /> <span>{monthEvents}</span></div>
        )}
      </Card>

      <Card className="cal-location">
        <div className="form-row" dir={isAr ? 'rtl' : 'ltr'}>
          <label><Icon name="Globe" size={14} /> {t('country')}</label>
          <select className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-row" dir={isAr ? 'rtl' : 'ltr'}>
          <label><Icon name="MapPin" size={14} /> {t('city')}</label>
          <input className="input" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t('enterCity')} />
        </div>
        <div className="cal-loc-note muted" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
          <Icon name="Info" size={13} /> {t('calendarNote').replace('{city}', city).replace('{country}', country)}
        </div>
      </Card>

      <div className="cal-nav">
        <button className="btn btn-ghost" onClick={() => setOffset((o) => o - 1)}><Icon name="ChevronLeft" size={16} /> {t('timelinePrev')}</button>
        <button className="btn btn-ghost" onClick={() => setOffset(0)}>{t('todayLabel')}</button>
        <button className="btn btn-ghost" onClick={() => setOffset((o) => o + 1)}>{t('timelineNext')} <Icon name="ChevronRight" size={16} /></button>
      </div>
    </div>
  )
}
