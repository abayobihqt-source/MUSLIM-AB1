import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Camera, Pencil, Crown, Sparkles, Mail, Calendar, Globe, Palette, Award, BookOpen, Clock, Flame, TrendingUp } from 'lucide-react'
import { useProfile } from '../context/ProfileContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import { useNavigate } from 'react-router-dom'

function formatDuration(seconds) {
  if (!seconds || seconds < 60) return `${Math.floor(seconds || 0)}s`
  const m = Math.floor(seconds / 60)
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  const remM = m % 60
  if (h < 24) return `${h}h ${remM}m`
  const d = Math.floor(h / 24)
  return `${d}d ${h % 24}h`
}

function formatDate(iso) {
  if (!iso) return '—'
  try { return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) }
  catch { return '—' }
}

export default function Profile() {
  const navigate = useNavigate()
  const { profile, name, email, picture, joinDate, hasName, isFounder, updateProfile, setPicture } = useProfile()
  const { stats, achievements } = useApp()
  const { theme, mode } = useTheme()
  const { lang, t } = useLang()
  const [editing, setEditing] = useState(false)
  const [editName, setEditName] = useState(name)
  const [editEmail, setEditEmail] = useState(email)
  const fileRef = useRef(null)

  const completedBadges = (achievements || []).filter((a) => a.completed).length
  const totalBadges = (achievements || []).length
  const achievementPct = totalBadges > 0 ? Math.round((completedBadges / totalBadges) * 100) : 0

  const onPickPicture = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { alert(t('imageTooLarge')); return }
    const reader = new FileReader()
    reader.onload = () => setPicture(reader.result)
    reader.readAsDataURL(file)
  }

  const saveEdit = () => {
    updateProfile({ name: editName.trim(), email: editEmail.trim() })
    setEditing(false)
  }

  const openEdit = () => { setEditName(name); setEditEmail(email); setEditing(true) }

  const themeName = (() => {
    const names = { emerald: t('themeEmerald'), kaaba: t('themeKaaba'), midnight: t('themeMidnight'), desert: t('themeDesert'), ramadan: t('themeRamadan') }
    return names[theme] || theme
  })()

  const langName = lang === 'ar' ? 'العربية' : 'English'

  return (
    <div className="page">
      <PageHeader title={t('profile')} subtitle={t('profileSub')} icon="User" />

      {/* Founder Banner */}
      {isFounder && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="founder-banner">
          <Crown size={20} />
          <span>{t('founder')}</span>
          <span className="founder-banner-sub">· {t('earlyAccess')}</span>
        </motion.div>
      )}

      {/* Profile header card */}
      <Card className={`profile-header-card ${isFounder ? 'founder-border' : ''}`}>
        <div className="profile-avatar-wrap">
          <div className={`profile-avatar ${isFounder ? 'founder-avatar' : ''}`} onClick={() => fileRef.current?.click()}>
            {picture ? <img src={picture} alt={name || 'Profile'} /> : (hasName ? name.charAt(0).toUpperCase() : <Icon name="User" size={36} />)}
          </div>
          {isFounder && <Crown className="founder-crown" size={28} />}
          <button className="profile-camera-btn" onClick={() => fileRef.current?.click()} aria-label={t('profilePicture')}><Camera size={16} /></button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPickPicture} style={{ display: 'none' }} />
        </div>
        <h2 className="profile-display-name">{hasName ? name : t('welcome')}</h2>
        {isFounder && <div className="profile-founder-tag"><Crown size={14} /> {t('founder')}</div>}
        {email && <div className="profile-email-row"><Mail size={14} /> {email}</div>}
        {!hasName && <p className="muted profile-complete-prompt">{t('completeProfilePrompt')}</p>}
        <button className="btn btn-ghost btn-sm" onClick={openEdit} style={{ marginTop: 10 }}><Pencil size={14} /> {t('editProfile')}</button>
      </Card>

      {/* Account Info */}
      <Card className="profile-section">
        <h3 className="profile-section-title"><Icon name="User" size={16} /> {t('profile')}</h3>
        <div className="profile-info-grid">
          <div className="profile-info-row"><span className="profile-info-label"><BookOpen size={14} /> {t('yourName')}</span><span className="profile-info-value">{hasName ? name : '—'}</span></div>
          <div className="profile-info-row"><span className="profile-info-label"><Mail size={14} /> {t('yourEmail')}</span><span className="profile-info-value">{email || '—'}</span></div>
          <div className="profile-info-row"><span className="profile-info-label"><Calendar size={14} /> {t('joinDate')}</span><span className="profile-info-value">{formatDate(joinDate)}</span></div>
          <div className="profile-info-row"><span className="profile-info-label"><Globe size={14} /> {t('preferredLanguage')}</span><span className="profile-info-value">{langName}</span></div>
          <div className="profile-info-row"><span className="profile-info-label"><Palette size={14} /> {t('currentTheme')}</span><span className="profile-info-value">{themeName} · {mode === 'dark' ? t('dark') : t('light')}</span></div>
        </div>
      </Card>

      {/* Founder Section */}
      {isFounder && (
        <Card className="profile-section founder-section">
          <h3 className="profile-section-title"><Crown size={16} /> {t('founderSection')}</h3>
          <div className="founder-perks">
            <div className="founder-perk"><Crown size={18} /><span>{t('founderCrown')}</span></div>
            <div className="founder-perk"><Sparkles size={18} /><span>{t('earlyAccessBadge')}</span></div>
            <div className="founder-perk"><Award size={18} /><span>{t('founderBadge')}</span></div>
            <div className="founder-perk"><Palette size={18} /><span>{t('goldenBorder')}</span></div>
          </div>
          <p className="founder-welcome-msg">{t('founderWelcome')} 🏅</p>
        </Card>
      )}

      {/* Account Statistics */}
      <Card className="profile-section">
        <h3 className="profile-section-title"><TrendingUp size={16} /> {t('accountStatistics')}</h3>
        <div className="profile-stats-grid">
          <StatBox icon="Sparkles" label={t('aiQuestionsAsked')} value={stats.aiQuestionsAsked} color="#7c3aed" />
          <StatBox icon="BookOpen" label={t('adhkarRead')} value={stats.adhkarRead} color="var(--primary)" />
          <StatBox icon="ScrollText" label={t('hadithRead')} value={stats.hadithRead} color="var(--accent)" />
          <StatBox icon="Landmark" label={t('historyArticlesRead')} value={stats.historyArticlesRead} color="#0ea5e9" />
          <StatBox icon="GraduationCap" label={t('quizLevelsCompleted')} value={stats.quizLevelsCompleted} color="#d4af37" />
          <StatBox icon="Clock" label={t('timelineEventsVisited')} value={stats.timelineEventsVisited} color="#06b6d4" />
          <StatBox icon="Users" label={t('prophetsViewed')} value={stats.prophetsViewed} color="#f97316" />
          <StatBox icon="Clock" label={t('totalTimeUsingApp')} value={formatDuration(stats.totalAppTimeSeconds)} color="#8b5cf6" />
          <StatBox icon="Flame" label={t('currentStreak')} value={`${stats.currentStreak} ${t('days')}`} color="#f97316" />
        </div>
      </Card>

      {/* Achievements Summary */}
      <Card className="profile-section">
        <h3 className="profile-section-title"><Award size={16} /> {t('achievements')}</h3>
        <div className="profile-achievement-summary">
          <div className="profile-achievement-ring">
            <div className="profile-achievement-pct">{achievementPct}%</div>
          </div>
          <div className="profile-achievement-info">
            <div className="profile-achievement-count">{completedBadges} / {totalBadges} {t('badges')}</div>
            <div className="muted">{t('achievementPercentage')}: {achievementPct}%</div>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/achievements')} style={{ marginTop: 8 }}>{t('viewAchievements')}</button>
          </div>
        </div>
      </Card>

      {/* Reading Progress */}
      <Card className="profile-section">
        <h3 className="profile-section-title"><BookOpen size={16} /> {t('readingProgress')}</h3>
        <div className="profile-progress-rows">
          <ProgressRow label={t('adhkarRead')} value={stats.adhkarRead} max={47} />
          <ProgressRow label={t('hadithRead')} value={stats.hadithRead} max={52} />
          <ProgressRow label={t('duasRead')} value={stats.duasRead} max={36} />
          <ProgressRow label={t('names')} value={stats.namesViewed} max={99} />
          <ProgressRow label={t('historyArticlesRead')} value={stats.historyArticlesRead} max={10} />
          <ProgressRow label={t('timelineEventsVisited')} value={stats.timelineEventsVisited} max={13} />
          <ProgressRow label={t('prophetsViewed')} value={stats.prophetsViewed} max={22} />
        </div>
      </Card>

      {/* Quiz Progress */}
      <Card className="profile-section">
        <h3 className="profile-section-title"><Icon name="GraduationCap" size={16} /> {t('quizProgress')}</h3>
        <div className="profile-progress-rows">
          <ProgressRow label={t('quizLevelsCompleted')} value={stats.quizLevelsCompleted} max={100} />
        </div>
      </Card>

      {/* Edit Modal */}
      {editing && (
        <Modal open onClose={() => setEditing(false)} title={t('editProfile')} size="sm"
          footer={<><button className="btn btn-ghost" onClick={() => setEditing(false)}>{t('cancel')}</button><button className="btn btn-primary" onClick={saveEdit}>{t('save')}</button></>}>
          <div className="admin-form">
            <div className="form-row">
              <label>{t('yourName')}</label>
              <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder={t('yourName')} autoFocus />
            </div>
            <div className="form-row">
              <label>{t('yourEmail')}</label>
              <input className="input" type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} placeholder={t('emailPlaceholder')} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

function StatBox({ icon, label, value, color }) {
  return (
    <div className="profile-stat-box">
      <span className="profile-stat-icon" style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, color }}><Icon name={icon} size={18} /></span>
      <div>
        <div className="profile-stat-value">{value}</div>
        <div className="profile-stat-label">{label}</div>
      </div>
    </div>
  )
}

function ProgressRow({ label, value, max }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div className="profile-progress-row">
      <div className="profile-progress-head"><span>{label}</span><span className="muted">{value} / {max}</span></div>
      <div className="profile-progress-bar-track"><div className="profile-progress-bar-fill" style={{ width: `${pct}%` }} /></div>
    </div>
  )
}
