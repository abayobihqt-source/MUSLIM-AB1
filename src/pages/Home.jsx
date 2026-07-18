import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import { useApp } from '../context/DataContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useStreak } from '../hooks/useStreak.js'
import { loadJSON } from '../services/storage.js'
import { getDailyItem } from '../utils/helpers.js'
import { gregorianToHijri, formatGregorian } from '../utils/date.js'
import { adhkar } from '../data/adhkar.js'
import { hadith } from '../data/hadith.js'
import { dua } from '../data/dua.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatCard from '../components/StatCard.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Badge from '../components/Badge.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'

const REFLECTIONS = [
  'The best of deeds is the one done consistently, even if small.',
  'Whoever relies on Allah, He is sufficient for him.',
  'Patience is at the first stroke of calamity.',
  'The believer who mixes with people and bears their harm is better than the one who does not.',
  'Speak good or remain silent.',
  'The most beloved of people to Allah are those most beneficial to people.',
  'Take advantage of five before five: your youth before old age, your health before illness, your wealth before poverty, your free time before busyness, and your life before death.'
]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
}
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28 } }
}

export default function Home() {
  const navigate = useNavigate()
  const { stats, dailyFlags, achievements } = useApp()
  const streak = useStreak()
  const { name, hasName, isFounder } = useProfile()
  const { t, lang } = useLang()
  const isAr = lang === 'ar'
  const founderMessage = loadJSON('founderMessage', '')

  // Register today's login (idempotent)
  useEffect(() => {
    streak.checkIn()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const todayAdhkar = useMemo(() => getDailyItem(adhkar), [])
  const todayHadith = useMemo(() => getDailyItem(hadith), [])
  const todayDua = useMemo(() => getDailyItem(dua), [])
  const todayReflection = useMemo(
    () => getDailyItem(REFLECTIONS.map((r, i) => ({ id: i, text: r }))).text,
    []
  )

  const hijri = gregorianToHijri(new Date())

  const trackerRows = [
    { key: 'login', label: t('dailyLogin'), icon: 'LogIn', done: streak.current > 0 },
    { key: 'adhkar', label: t('dailyAdhkar'), icon: 'BookOpen', done: dailyFlags.adhkar },
    { key: 'hadith', label: t('dailyHadith'), icon: 'ScrollText', done: dailyFlags.hadith },
    { key: 'dua', label: t('dailyDua'), icon: 'HandHeart', done: dailyFlags.dua },
    { key: 'tasbih', label: t('dailyTasbih'), icon: 'Hand', done: dailyFlags.tasbih }
  ]

  const topAchievements = (achievements || []).slice(0, 4)

  return (
    <div className="page">
      <PageHeader title={t('dashboard')} subtitle={t('dashboardSub')} icon="House" />

      <motion.div variants={container} initial="hidden" animate="show" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Founder message card (shown when a message exists) */}
        {founderMessage && (
          <motion.div variants={item}>
            <Card style={{ borderLeft: '4px solid #d4af37', background: 'color-mix(in srgb, #d4af37 5%, var(--surface))' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, color: '#d4af37', fontWeight: 700, fontSize: '0.8rem' }}>
                <Crown size={14} /> {t('founder')} {isAr ? 'رسالة' : 'Message'}
              </div>
              <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text)', margin: 0 }}>{founderMessage}</p>
            </Card>
          </motion.div>
        )}

        {/* Hero greeting */}
        <motion.div variants={item}>
          <Card style={{ overflow: 'hidden', position: 'relative' }}>
            <div className="hero-glow" aria-hidden />
            <ArabicText size="2xl" className="hero-salam">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</ArabicText>
            <h1 className="hero-name">{hasName ? name : t('welcome')}</h1>
            {isFounder && <div className="hero-founder-badge"><Crown size={14} /> {t('founder')}</div>}
            {hasName ? <p className="hero-welcome">{t('welcomeBack')}</p> : <p className="hero-welcome"><button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline', padding: 0, font: 'inherit' }}>{t('completeProfile')}</button></p>}
            <p className="muted">{t('welcomePrompt')}</p>
            <div className="hero-reminder">
              <Icon name="Lightbulb" size={18} />
              <span><strong>{t('todayReminder').split(':')[0]}:</strong> {t('todayReminder').split(':')[1]}</span>
            </div>
            <div className="hero-date">
              <span>{hijri.day} {hijri.month.en} {hijri.year} AH</span>
              <span className="dot">•</span>
              <span>{formatGregorian(new Date())}</span>
            </div>
          </Card>
        </motion.div>

        {/* Dashboard cards */}
        <motion.div variants={item}>
          <SectionCard title={t('today')} icon="Sunrise">
            <div className="grid-cards">
              <DashCard icon="BookOpen" color="var(--primary)" title={t('adhkarOfTheDay')} sub={truncate(todayAdhkar.translation, 60)} onClick={() => navigate('/adhkar')} />
              <DashCard icon="ScrollText" color="var(--accent)" title={t('hadithOfTheDay')} sub={truncate(todayHadith.translation, 60)} onClick={() => navigate('/hadith')} />
              <DashCard icon="HandHeart" color="#e11d48" title={t('duaOfTheDay')} sub={truncate(todayDua.translation, 60)} onClick={() => navigate('/dua')} />
              <DashCard icon="Lightbulb" color="#d97706" title={t('dailyReflection')} sub={truncate(todayReflection, 70)} onClick={() => navigate('/articles')} />
              <DashCard icon="BookOpenCheck" color="#0ea5e9" title={t('continueReading')} sub={t('pickUpWhereYouLeftOff')} onClick={() => navigate('/articles')} />
              <DashCard icon="Hand" color="#7c3aed" title={t('openTasbih')} sub={`${t('allTime')}: ${stats.totalTasbih}`} onClick={() => navigate('/tasbih')} />
              <DashCard icon="Flame" color="#f97316" title={t('dailyStreak')} sub={`${streak.current} ${streak.current === 1 ? t('day') : t('days')}`} onClick={() => navigate('/statistics')} />
              <DashCard icon="Sparkles" color="#0f7c66" title={t('askAI')} sub={t('yourIslamicAIAssistant')} onClick={() => navigate('/ask-ai')} />
              <DashCard icon="Landmark" color="#0f7c66" title={t('history')} sub={t('historySub')} onClick={() => navigate('/history')} />
              <DashCard icon="GraduationCap" color="#7c3aed" title={t('quiz')} sub={t('quizSub')} onClick={() => navigate('/quiz')} />
              <DashCard icon="MessageCircle" color="#0ea5e9" title={t('offlineAssistant')} sub={t('offlineSub')} onClick={() => navigate('/offline-assistant')} />
            </div>
          </SectionCard>
        </motion.div>

        {/* Daily tracker */}
        <motion.div variants={item}>
          <SectionCard title={t('dailyTracker')} icon="ListChecks">
            <div className="tracker-list">
              {trackerRows.map((row) => (
                <div className="tracker-row" key={row.key}>
                  <span className="tracker-ic"><Icon name={row.icon} size={18} /></span>
                  <span className="tracker-label">{row.label}</span>
                  <span className={`tracker-state ${row.done ? 'done' : ''}`}>
                    <Icon name={row.done ? 'Check' : 'Circle'} size={18} />
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </motion.div>

        {/* Streak summary */}
        <motion.div variants={item}>
          <SectionCard title={t('streakSummary')} icon="Flame">
            <div className="grid-cards">
              <StatCard icon="Flame" label={t('currentStreak')} value={streak.current} color="#f97316" suffix={` ${t('days')}`} />
              <StatCard icon="Trophy" label={t('longestStreak')} value={streak.longest} color="#d4af37" suffix={` ${t('days')}`} />
            </div>
            <div style={{ marginTop: 14 }}>
              <ProgressBar value={streak.weeklyProgress} max={7} label={t('weeklyProgress')} />
            </div>
            <div style={{ marginTop: 10 }}>
              <ProgressBar value={streak.monthlyProgress} max={31} label={t('monthlyProgress')} />
            </div>
          </SectionCard>
        </motion.div>

        {/* Achievements preview */}
        <motion.div variants={item}>
          <SectionCard title={t('achievements')} icon="Award" action={<button className="btn btn-ghost btn-sm" onClick={() => navigate('/statistics')}>{t('viewAll')}</button>}>
            {topAchievements.length === 0 ? (
              <p className="muted">{t('noData')}</p>
            ) : (
              <div className="badge-grid">
                {topAchievements.map((a) => (
                  <Badge key={a.id} icon={a.icon} title={a.title} description={a.description} completed={a.completed} progress={a.progress} />
                ))}
              </div>
            )}
          </SectionCard>
        </motion.div>
      </motion.div>
    </div>
  )
}

function DashCard({ icon, color, title, sub, onClick }) {
  return (
    <Card onClick={onClick} className="dash-card" style={{ padding: 16, cursor: 'pointer' }}>
      <span className="dash-ic" style={{ background: `color-mix(in srgb, ${color} 18%, transparent)`, color }}>
        <Icon name={icon} size={20} />
      </span>
      <div className="dash-body">
        <div className="dash-title">{title}</div>
        <div className="dash-sub">{sub}</div>
      </div>
      <Icon name="ChevronRight" size={16} className="dash-chev" />
    </Card>
  )
}

function truncate(str, n) {
  if (!str) return ''
  return str.length > n ? str.slice(0, n) + '…' : str
}
