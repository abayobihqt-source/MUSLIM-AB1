import { useTheme } from '../context/ThemeContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { clearAll } from '../services/storage.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import ThemeSwitcher from '../components/ThemeSwitcher.jsx'
import Modal from '../components/Modal.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { Crown, MessageSquare, GitCommit, Sparkles, Wrench } from 'lucide-react'

export default function SettingsPage() {
  const { theme, mode, setMode, fontSize, setFontSize, resetSettings } = useTheme()
  const { lang, setLang, t } = useLang()
  const { isFounder } = useProfile()
  const navigate = useNavigate()
  const [confirmReset, setConfirmReset] = useState(false)

  const doReset = () => {
    clearAll()
    resetSettings()
    setConfirmReset(false)
    setTimeout(() => window.location.reload(), 200)
  }

  const FONT_SIZES = [
    { value: 14, label: t('settingsSmall') },
    { value: 16, label: t('settingsDefault') },
    { value: 18, label: t('settingsLarge') },
    { value: 20, label: t('settingsXLarge') },
    { value: 22, label: t('settingsXXLarge') }
  ]

  return (
    <div className="page">
      <PageHeader title={t('settings')} subtitle={t('settingsSub')} icon="Settings" />

      <Card className="settings-section">
        <div className="settings-label"><Icon name="Palette" size={18} /> {t('theme')}</div>
        <p className="muted settings-hint">{t('themeHint')}</p>
        <ThemeSwitcher />
      </Card>

      <Card className="settings-section">
        <div className="settings-label"><Icon name="SunMoon" size={18} /> {t('appearance')}</div>
        <div className="mode-toggle">
          <button className={`mode-btn ${mode === 'light' ? 'active' : ''}`} onClick={() => setMode('light')}>
            <Icon name="Sun" size={18} /> {t('light')}
          </button>
          <button className={`mode-btn ${mode === 'dark' ? 'active' : ''}`} onClick={() => setMode('dark')}>
            <Icon name="Moon" size={18} /> {t('dark')}
          </button>
        </div>
      </Card>

      <Card className="settings-section">
        <div className="settings-label"><Icon name="Type" size={18} /> {t('fontSize')}</div>
        <div className="font-size-grid">
          {FONT_SIZES.map((f) => (
            <button
              key={f.value}
              className={`font-size-btn ${fontSize === f.value ? 'active' : ''}`}
              onClick={() => setFontSize(f.value)}
              style={{ fontSize: f.value }}
            >
              A
              <span className="fs-label">{f.label}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card className="settings-section">
        <div className="settings-label"><Icon name="Languages" size={18} /> {t('language')}</div>
        <p className="muted settings-hint">{t('languageHint')}</p>
        <div className="mode-toggle">
          <button className={`mode-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>
            🇺🇸 English
          </button>
          <button className={`mode-btn ${lang === 'ar' ? 'active' : ''}`} onClick={() => setLang('ar')} style={lang === 'ar' ? { fontFamily: 'var(--font-arabic)' } : undefined}>
            🇸🇦 العربية
          </button>
        </div>
      </Card>

      {/* What's New — visible to everyone */}
      <Card className="settings-section">
        <div className="settings-label"><Icon name="Sparkles" size={18} /> {lang === 'ar' ? 'ما الجديد' : "What's New"}</div>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/whats-new')}>
          {lang === 'ar' ? 'عرض آخر التحديثات' : 'View latest updates'}
        </button>
      </Card>

      {/* Founder-only sections */}
      {isFounder && (
        <>
          <Card className="settings-section" style={{ borderColor: 'color-mix(in srgb, #d4af37 30%, var(--border))' }}>
            <div className="settings-label" style={{ color: '#d4af37' }}><Crown size={18} /> {lang === 'ar' ? 'أدوات المؤسس' : 'Founder Tools'}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/founder-tools')} style={{ justifyContent: 'flex-start' }}>
                <Wrench size={14} /> {lang === 'ar' ? 'لوحة الأدوات' : 'Tools Panel'}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/founder-message')} style={{ justifyContent: 'flex-start' }}>
                <MessageSquare size={14} /> {lang === 'ar' ? 'رسالة المؤسس' : 'Founder Message'}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/changelog')} style={{ justifyContent: 'flex-start' }}>
                <GitCommit size={14} /> {lang === 'ar' ? 'سجل التغييرات' : 'Changelog Editor'}
              </button>
            </div>
          </Card>
        </>
      )}

      <Card className="settings-section danger-section">
        <div className="settings-label danger"><Icon name="AlertTriangle" size={18} /> {t('reset')}</div>
        <p className="muted">{t('resetDesc')}</p>
        <button className="btn btn-danger" onClick={() => setConfirmReset(true)}>
          <Icon name="RotateCcw" size={16} /> {t('resetAll')}
        </button>
      </Card>

      <p className="settings-foot muted">AB1 Muslim v2.0.0 • {t('aboutBlessing')}</p>

      {confirmReset && (
        <Modal open onClose={() => setConfirmReset(false)} title={t('reset')} size="sm"
          footer={
            <>
              <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>{t('cancel')}</button>
              <button className="btn btn-danger" onClick={doReset}>{t('reset')}</button>
            </>
          }>
          <p>{t('resetDesc')}</p>
        </Modal>
      )}
    </div>
  )
}
