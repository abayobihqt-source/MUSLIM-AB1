import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Lock, Check, Crown } from 'lucide-react'
import { useApp } from '../context/DataContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { achievements, achievementCategories } from '../data/achievements.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Tabs from '../components/Tabs.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Icon from '../components/Icon.jsx'

const TIER_COLORS = {
  bronze: { bg: '#92400e', glow: 'rgba(146,64,14,0.3)' },
  silver: { bg: '#64748b', glow: 'rgba(100,116,139,0.3)' },
  gold: { bg: '#d4af37', glow: 'rgba(212,175,55,0.4)' },
  special: { bg: '#7c3aed', glow: 'rgba(124,58,237,0.4)' }
}

export default function Achievements() {
  const { getAchievements, isFounder } = useApp()
  const { isFounder: profileFounder } = useProfile()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [activeCat, setActiveCat] = useState('all')

  const allAchievements = getAchievements()

  const tabs = [
    { id: 'all', label: t('all'), icon: 'LayoutGrid' },
    ...achievementCategories.map((c) => ({ id: c.id, label: isAr ? c.nameAr : c.name, icon: c.icon }))
  ]

  const filtered = useMemo(() => {
    if (activeCat === 'all') return allAchievements
    return allAchievements.filter((a) => a.category === activeCat)
  }, [allAchievements, activeCat])

  const completed = allAchievements.filter((a) => a.completed).length
  const total = allAchievements.length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="page">
      <PageHeader title={t('achievementsPage')} subtitle={t('achievementsSub')} icon="Award" />

      {/* Overall progress */}
      <Card className="achievements-overview">
        <div className="achievements-overview-ring">
          <div className="achievements-overview-pct">{pct}%</div>
        </div>
        <div className="achievements-overview-info">
          <div className="achievements-overview-count">{completed} / {total}</div>
          <div className="muted">{t('ofBadges')} · {t('achievementPercentage')}</div>
          <div style={{ marginTop: 8 }}>
            <ProgressBar value={completed} max={total} label={`${t('completedBadges')}: ${completed}`} />
          </div>
        </div>
      </Card>

      {isFounder && (
        <Card className="founder-banner-card">
          <Crown size={24} />
          <div>
            <div style={{ fontWeight: 700, color: '#d4af37' }}>{t('founder')}</div>
            <div className="muted" style={{ fontSize: '0.82rem' }}>{t('earlyAccessBadge')}</div>
          </div>
        </Card>
      )}

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />

      <div className="achievements-grid" style={{ marginTop: 16 }}>
        {filtered.map((a, i) => {
          const tierColor = TIER_COLORS[a.tier] || TIER_COLORS.bronze
          const title = isAr ? (a.titleAr || a.title) : a.title
          const desc = isAr ? (a.descriptionAr || a.description) : a.description
          return (
            <motion.div key={a.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
              <Card className={`achievement-badge-card ${a.completed ? 'unlocked' : 'locked'}`}>
                <div className="badge-medallion" style={{
                  background: a.completed ? `linear-gradient(135deg, ${tierColor.bg}, color-mix(in srgb, ${tierColor.bg} 60%, #000))` : 'var(--surface-2)',
                  boxShadow: a.completed ? `0 4px 20px ${tierColor.glow}` : 'none',
                  color: a.completed ? '#fff' : 'var(--text-soft)'
                }}>
                  {a.completed ? <Icon name={a.icon} size={28} /> : <Lock size={24} />}
                  {a.completed && a.tier === 'special' && <Crown className="badge-crown-overlay" size={16} />}
                </div>
                <div className="badge-info">
                  <div className="badge-title">{title}</div>
                  <div className="badge-desc">{desc}</div>
                  <div className="badge-tier" style={{ color: a.completed ? tierColor.bg : 'var(--text-soft)' }}>
                    {t(a.tier)}
                  </div>
                  {!a.completed && (
                    <div className="badge-progress-wrap">
                      <ProgressBar value={a.value} max={a.target} showValue={false} />
                      <span className="badge-progress-text">{a.value} / {a.target}</span>
                    </div>
                  )}
                  {a.completed && <div className="badge-unlocked-tag"><Check size={12} /> {t('unlocked')}</div>}
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
