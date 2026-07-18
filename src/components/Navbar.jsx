// Muslim Navbar — sticky top app bar with logo, search, language selector, dark toggle
import { useNavigate } from 'react-router-dom'
import { Search, Sun, Moon, Globe } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'

export default function Navbar() {
  const navigate = useNavigate()
  const { mode, setMode } = useTheme()
  const { lang, setLang, t } = useLang()
  const isDark = mode === 'dark'
  const [langOpen, setLangOpen] = useState(false)
  const toggleMode = () => setMode(isDark ? 'light' : 'dark')

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass"
      style={{
        position: 'sticky', top: 0, zIndex: 40,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 'var(--gap-md)', padding: '0.55rem var(--gap-md)', height: 60,
        borderRadius: 0, borderLeft: 'none', borderRight: 'none', borderTop: 'none',
        backdropFilter: 'blur(20px) saturate(160%)', WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      }}
    >
      <button type="button" onClick={() => navigate('/')} aria-label={t('muslimHome')} style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-sm)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
        <img src="./favicon.svg" alt="" width={36} height={36} style={{ borderRadius: 10, display: 'block', flexShrink: 0 }} onError={(e) => { e.currentTarget.style.display = 'none' }} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.02em', color: 'var(--text)' }}>{t('appName')}</span>
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-xs)', position: 'relative' }}>
        <button type="button" aria-label={t('search')} onClick={() => navigate('/search')} className="btn btn-ghost btn-icon" style={{ color: 'var(--text-soft)', border: '1px solid transparent', width: 40, height: 40 }}>
          <Search size={20} />
        </button>
        <button type="button" aria-label={t('language')} onClick={() => setLangOpen((v) => !v)} className="btn btn-ghost btn-icon" style={{ color: 'var(--text-soft)', border: '1px solid transparent', width: 40, height: 40 }}>
          <Globe size={20} />
        </button>
        {langOpen && (
          <>
            <div style={{ position: 'fixed', inset: 0, zIndex: 39 }} onClick={() => setLangOpen(false)} />
            <div className="glass" style={{ position: 'absolute', top: 48, insetInlineEnd: 0, zIndex: 50, borderRadius: 'var(--radius-md)', padding: '6px', minWidth: 140, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <button onClick={() => { setLang('en'); setLangOpen(false) }} style={{ padding: '8px 12px', borderRadius: 'var(--radius-sm)', textAlign: 'start', background: lang === 'en' ? 'var(--primary-soft)' : 'transparent', color: lang === 'en' ? 'var(--primary)' : 'var(--text)', fontWeight: 600, border: 'none', cursor: 'pointer' }}>English</button>
              <button onClick={() => { setLang('ar'); setLangOpen(false) }} style={{ padding: '8px 12px', borderRadius: 'var(--radius-sm)', textAlign: 'start', background: lang === 'ar' ? 'var(--primary-soft)' : 'transparent', color: lang === 'ar' ? 'var(--primary)' : 'var(--text)', fontWeight: 600, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-arabic)' }}>العربية</button>
            </div>
          </>
        )}
        <button type="button" aria-label={isDark ? t('switchToLight') : t('switchToDark')} onClick={toggleMode} className="btn btn-ghost btn-icon" style={{ color: 'var(--text-soft)', border: '1px solid transparent', width: 40, height: 40 }}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </motion.header>
  )
}
