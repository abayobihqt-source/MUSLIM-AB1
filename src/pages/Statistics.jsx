import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useStreak } from '../hooks/useStreak.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SectionCard from '../components/SectionCard.jsx'
import StatCard from '../components/StatCard.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Badge from '../components/Badge.jsx'
import Icon from '../components/Icon.jsx'

export default function StatisticsPage() {
  const { stats, achievements } = useApp()
  const { t, lang } = useLang()
  const streak = useStreak()
  const isAr = lang === 'ar'

  // Build a 7-day activity chart from streak history
  const weekData = useMemo(() => {
    const history = new Set(Array.isArray(streak.streak?.history) ? streak.streak.history : [])
    const days = []
    const today = new Date()
    const locale = isAr ? 'ar-EG' : 'en-US'
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      days.push({
        label: d.toLocaleDateString(locale, { weekday: 'short' }).slice(0, 2),
        active: history.has(key)
      })
    }
    return days
  }, [streak.streak?.history, lang, isAr])

  // Category breakdown for reading progress
  const readingData = [
    { label: t('adhkar'), value: stats.adhkarRead, total: 47, color: 'var(--primary)' },
    { label: t('hadithPage'), value: stats.hadithRead, total: 52, color: 'var(--accent)' },
    { label: t('duaPage'), value: stats.duasRead, total: 36, color: '#e11d48' },
    { label: t('names'), value: stats.namesViewed, total: 99, color: '#d4af37' }
  ]

  const completedCount = (achievements || []).filter((a) => a.completed).length

  return (
    <div className="page">
      <PageHeader title={t('statistics')} subtitle={t('statisticsSub')} icon="ChartColumn" />

      <div className="stats-grid">
        <StatCard icon="CalendarCheck" label={t('daysActive')} value={stats.daysActive || streak.daysActive} color="var(--primary)" suffix="" />
        <StatCard icon="BookOpen" label={t('adhkarRead')} value={stats.adhkarRead} color="var(--primary)" />
        <StatCard icon="ScrollText" label={t('hadithRead')} value={stats.hadithRead} color="var(--accent)" />
        <StatCard icon="HandHeart" label={t('duasRead')} value={stats.duasRead} color="#e11d48" />
        <StatCard icon="Heart" label={t('favorites')} value={stats.favorites} color="#ef4444" />
        <StatCard icon="Hand" label={t('totalTasbih')} value={stats.totalTasbih} color="#7c3aed" />
        <StatCard icon="Flame" label={t('currentStreak')} value={streak.current} color="#f97316" suffix={` ${t('days')}`} />
        <StatCard icon="Trophy" label={t('longestStreak')} value={streak.longest} color="#d4af37" suffix={` ${t('days')}`} />
      </div>

      {/* Weekly activity chart */}
      <SectionCard title={t('weeklyActivity')} icon="CalendarDays">
        <div className="chart-week">
          {weekData.map((d, i) => (
            <div className="chart-col" key={i}>
              <div className="chart-bar-wrap">
                <motion.div
                  className={`chart-bar ${d.active ? 'active' : ''}`}
                  initial={{ height: 0 }}
                  animate={{ height: d.active ? '100%' : '12%' }}
                  transition={{ delay: i * 0.06, type: 'spring', stiffness: 120 }}
                />
              </div>
              <span className="chart-label">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="muted chart-caption" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{t('ofLast7DaysActive').replace('{n}', streak.weeklyProgress)}</p>
      </SectionCard>

      {/* Reading progress */}
      <SectionCard title={t('readingProgressSection')} icon="BookOpenCheck">
        <div className="reading-progress">
          {readingData.map((r) => (
            <div key={r.label} className="reading-row">
              <ProgressBar value={r.value} max={r.total} label={`${r.label} (${r.value}/${r.total})`} color={r.color} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Achievements */}
      <SectionCard title={`${t('achievements')} (${completedCount}/${(achievements || []).length})`} icon="Award">
        <div className="badge-grid">
          {(achievements || []).map((a) => (
            <Badge key={a.id} icon={a.icon} title={a.title} description={a.description} completed={a.completed} progress={a.progress} />
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
