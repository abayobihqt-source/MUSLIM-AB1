// AB1 Muslim — About page
// App identity, version, feature grid, disclaimer, and Arabic blessing.
// Includes the hidden 7-tap logo secret for Founder to unlock AB1 Legacy theme.

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../context/LanguageContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'

const APP_VERSION = '2.0.0'

// Feature keys map to translation keys: aboutFeature{Key}Title and aboutFeature{Key}Desc
const FEATURES = [
  { icon: 'Heart', key: 'Adhkar' },
  { icon: 'ScrollText', key: 'Hadith' },
  { icon: 'HandHeart', key: 'Dua' },
  { icon: 'Repeat', key: 'Tasbih' },
  { icon: 'Sparkles', key: 'Names' },
  { icon: 'Landmark', key: 'History' },
  { icon: 'Clock', key: 'Timeline' },
  { icon: 'GitBranch', key: 'FamilyTree' },
  { icon: 'GraduationCap', key: 'Quiz' },
  { icon: 'MessageCircle', key: 'OfflineAssistant' },
  { icon: 'Bot', key: 'AskAI' },
  { icon: 'Calendar', key: 'HijriCalendar' },
  { icon: 'Palette', key: 'Themes' },
  { icon: 'Languages', key: 'Bilingual' },
]

export default function AboutPage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const { isFounder } = useProfile()
  const { setTheme } = useTheme()
  const [tapCount, setTapCount] = useState(0)
  const [showToast, setShowToast] = useState(false)
  const tapTimer = useRef(null)

  const onLogoTap = () => {
    if (!isFounder) return // only founder can unlock
    const next = tapCount + 1
    setTapCount(next)
    if (tapTimer.current) clearTimeout(tapTimer.current)
    tapTimer.current = setTimeout(() => setTapCount(0), 3000) // reset after 3s of no taps
    if (next >= 7) {
      setTheme('ab1-legacy')
      setShowToast(true)
      setTapCount(0)
      setTimeout(() => setShowToast(false), 3000)
    }
  }

  return (
    <div className="page">
      <PageHeader title={t('about')} subtitle={t('aboutSub')} icon="Info" />

      {/* Founder toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            style={{
              position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)', zIndex: 100,
              background: 'linear-gradient(135deg, #d4af37, #f0c14b)', color: '#000',
              padding: '10px 20px', borderRadius: 'var(--radius-pill)', fontWeight: 700, fontSize: '0.88rem',
              boxShadow: '0 8px 32px rgba(212,175,55,0.4)',
            }}
          >
            👑 Welcome back, Founder.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero / app identity */}
      <Card
        className="about-hero"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          textAlign: 'center',
          padding: '28px 20px',
          background:
            'radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--primary) 22%, transparent), transparent 70%)',
        }}
      >
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="about-hero__logo"
          onClick={onLogoTap}
          style={{
            width: 80,
            height: 80,
            borderRadius: 'var(--radius-lg)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            color: '#fff',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <Icon name="Moon" size={42} />
        </motion.span>
        <h1
          className="about-hero__name"
          style={{ margin: 0, fontSize: '2rem', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.01em' }}
        >
          {t('appName')}
        </h1>
        <span
          className="badge about-hero__version"
          style={{
            background: 'var(--primary-soft)',
            color: 'var(--primary)',
            fontWeight: 700,
          }}
        >
          v{APP_VERSION}
        </span>
        <p
          className="about-hero__desc"
          dir={isAr ? 'rtl' : 'ltr'}
          style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-soft)', lineHeight: 1.6, maxWidth: 460, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
        >
          {t('aboutHeroDesc')}
        </p>
      </Card>

      {/* Features grid */}
      <h2
        className="about-section-title"
        dir={isAr ? 'rtl' : 'ltr'}
        style={{
          marginTop: 22,
          marginBottom: 12,
          fontSize: '1.05rem',
          fontWeight: 700,
          color: 'var(--text)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}),
        }}
      >
        <Icon name="LayoutGrid" size={18} /> {t('aboutFeatures')}
      </h2>

      <div className="grid-cards about-features" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
        {FEATURES.map((f, i) => {
          const titleKey = `aboutFeature${f.key}Title`
          const descKey = `aboutFeature${f.key}Desc`
          return (
          <motion.div
            key={f.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.35), duration: 0.3 }}
          >
            <Card
              className="about-feature"
              style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6, height: '100%' }}
            >
              <span
                className="about-feature__icon"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={f.icon} size={18} />
              </span>
              <div dir={isAr ? 'rtl' : 'ltr'} style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>{t(titleKey)}</div>
              <div dir={isAr ? 'rtl' : 'ltr'} className="muted" style={{ fontSize: '0.78rem', lineHeight: 1.45, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                {t(descKey)}
              </div>
            </Card>
          </motion.div>
          )
        })}
      </div>

      {/* Credits / disclaimer */}
      <Card
        className="about-credits"
        style={{
          marginTop: 18,
          borderInlineStart: '3px solid var(--primary)',
          display: 'flex',
          gap: 12,
          alignItems: 'flex-start',
        }}
      >
        <span
          style={{
            flexShrink: 0,
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-md)',
            background: 'var(--primary-soft)',
            color: 'var(--primary)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="Info" size={18} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div dir={isAr ? 'rtl' : 'ltr'} style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 4, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>{t('aboutCredits')}</div>
          <p dir={isAr ? 'rtl' : 'ltr'} className="muted" style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
            {t('aboutDisclaimerMsg')}
          </p>
        </div>
      </Card>

      {/* Arabic blessing */}
      <Card
        className="about-blessing"
        style={{
          marginTop: 14,
          padding: '22px 16px',
          textAlign: 'center',
          background:
            'radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--primary) 12%, transparent), transparent 70%)',
        }}
      >
        <ArabicText size="xl" className="about-blessing__arabic">
          جَزَاكُمُ اللَّهُ خَيْرًا
        </ArabicText>
        <p dir={isAr ? 'rtl' : 'ltr'} className="muted" style={{ marginTop: 10, marginBottom: 0, fontSize: '0.85rem', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
          {t('aboutBlessingMsg')}
        </p>
      </Card>

      {/* Powered by AB1 + Founder Mode */}
      <div style={{ textAlign: 'center', marginTop: 16, marginBottom: 0 }}>
        <p style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-soft)', opacity: 0.7, letterSpacing: '0.04em', margin: 0 }}>
          Powered by <span style={{ color: 'var(--primary)', fontWeight: 800 }}>AB1</span>
        </p>
        {isFounder && (
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#d4af37', marginTop: 4, letterSpacing: '0.04em', margin: '4px 0 0 0' }}>
            👑 Founder Mode Enabled
          </p>
        )}
      </div>
    </div>
  )
}
