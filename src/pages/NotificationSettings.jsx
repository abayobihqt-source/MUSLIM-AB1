import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Bell, TestTube, Trash2, RefreshCw, Clipboard, Send, Crown, ShieldCheck } from 'lucide-react'
import { useNotifications } from '../context/NotificationContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import {
  isNativeSupported, isBrowserNotificationSupported, isNotificationSupported,
  buildNotificationContent, sendTestNotification, cancelAllNotifications,
  requestBrowserPermission, getDiagnostics, getAllScheduled
} from '../services/notifications.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import Icon from '../components/Icon.jsx'
import { useNavigate } from 'react-router-dom'

// Founder-only security check (client-side + must also be enforced natively)
const FOUNDER_EMAIL = 'abayobihqt@gmail.com'
function isFounderUser(email) {
  return Boolean(email && email.trim().toLowerCase() === FOUNDER_EMAIL)
}

export default function NotificationSettings() {
  const navigate = useNavigate()
  const { settings, types, toggleType, setTime, resetSettings, clearAllScheduled, rescheduleAll } = useNotifications()
  const { email, isFounder } = useProfile()
  const { t, lang } = useLang()
  const [devToolsOpen, setDevToolsOpen] = useState(false)
  const [diagnostics, setDiagnostics] = useState(null)
  const [testLog, setTestLog] = useState([])

  // Security: re-verify founder status (defense in depth — not just UI hiding)
  const founderVerified = isFounder && isFounderUser(email)

  const isAr = lang === 'ar'
  const supported = isNotificationSupported()

  const logTest = (msg) => {
    setTestLog((prev) => [{ ts: new Date().toLocaleTimeString(), msg }, ...prev].slice(0, 20))
  }

  const handleTest = (type) => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    const content = buildNotificationContent(type)
    const result = sendTestNotification({ type, title: content.title, message: content.message, deepLink: content.deepLink })
    if (result.success) {
      logTest(`✅ Sent test (${result.method}): ${type} → ${content.deepLink}`)
    } else {
      logTest(`❌ Failed (${result.method}): ${type} — ${result.error}`)
    }
  }

  const handleSendAll = () => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    types.forEach((type, i) => {
      setTimeout(() => {
        const content = buildNotificationContent(type.id)
        const result = sendTestNotification({ type: type.id, title: content.title, message: content.message, deepLink: content.deepLink })
        if (result.success) {
          logTest(`✅ Sent (${result.method}): ${type.id}`)
        } else {
          logTest(`❌ Failed (${result.method}): ${type.id}`)
        }
      }, i * 500)
    })
  }

  const handleClearAll = () => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    cancelAllNotifications()
    logTest('🗑️ Cleared all scheduled notifications')
  }

  const handleReschedule = () => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    rescheduleAll()
    logTest('🔄 Re-registered notification schedule')
  }

  const handleShowStatus = () => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    const scheduled = getAllScheduled()
    setDiagnostics({ scheduled, count: scheduled.length })
    logTest(`📋 ${scheduled.length} notifications scheduled`)
  }

  const handleDiagnostics = () => {
    if (!founderVerified) { logTest('⛔ Access denied — Founder only'); return }
    setDiagnostics(getDiagnostics())
    logTest('🧪 Diagnostics retrieved')
  }

  const handleRequestPermission = async () => {
    const result = await requestBrowserPermission()
    logTest(`🔔 Permission: ${result}`)
  }

  return (
    <div className="page">
      <PageHeader title={isAr ? 'إعدادات الإشعارات' : 'Notification Settings'} subtitle={isAr ? 'تحكم في تذكيراتك اليومية' : 'Control your daily reminders'} icon="Bell" />

      {/* Support status banner */}
      {!supported && (
        <Card className="notif-status-banner warning">
          <Icon name="AlertCircle" size={18} />
          <span>{isAr ? 'الإشعارات غير مدعومة في هذا المتصفح. ستعمل على تطبيق أندرويد.' : 'Notifications are not supported in this browser. They will work in the Android app.'}</span>
        </Card>
      )}
      {supported && !isNativeSupported() && isBrowserNotificationSupported() && (
        <Card className="notif-status-banner info">
          <Icon name="Info" size={18} />
          <span>{isAr ? 'وضع المتصفح: الإشعارات ستعمل عند تشغيل التطبيق داخل أندرويد ويب فيو.' : 'Browser mode: notifications will work when running inside the Android WebView app.'}</span>
          <button className="btn btn-ghost btn-sm" onClick={handleRequestPermission} style={{ marginLeft: 8 }}>{isAr ? 'طلب الإذن' : 'Grant permission'}</button>
        </Card>
      )}

      {/* Notification type toggles */}
      <div className="notif-types-list">
        {types.map((type) => {
          const s = settings[type.id] || { enabled: false }
          const label = isAr ? type.labelAr : type.label
          return (
            <Card key={type.id} className="notif-type-card">
              <div className="notif-type-head">
                <span className="notif-type-icon"><Icon name={type.icon} size={20} /></span>
                <div className="notif-type-info">
                  <div className="notif-type-label">{label}</div>
                  {type.hasTime !== false && s.enabled && (
                    <div className="notif-type-time">
                      <input
                        type="time"
                        value={s.time || type.defaultTime || '08:00'}
                        onChange={(e) => setTime(type.id, e.target.value)}
                        className="notif-time-input"
                      />
                    </div>
                  )}
                </div>
                <button
                  className={`notif-toggle ${s.enabled ? 'on' : 'off'}`}
                  onClick={() => toggleType(type.id)}
                  aria-label={isAr ? 'تبديل' : 'Toggle'}
                  role="switch"
                  aria-checked={s.enabled}
                >
                  <span className="notif-toggle-knob" />
                </button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Actions */}
      <Card className="notif-actions-section">
        <button className="btn btn-ghost btn-sm" onClick={() => { resetSettings(); logTest('Settings reset to defaults') }}>
          <Icon name="RotateCcw" size={14} /> {isAr ? 'استعادة الإعدادات الافتراضية' : 'Reset to defaults'}
        </button>
      </Card>

      {/* Founder Developer Tools — hidden for non-founders */}
      {founderVerified && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="founder-dev-section">
            <button
              className="founder-dev-header"
              onClick={() => setDevToolsOpen((v) => !v)}
              aria-expanded={devToolsOpen}
            >
              <span className="founder-dev-title">
                <Crown size={18} /> {isAr ? '🛠️ أدوات المطور للمؤسس' : '🛠️ Founder Developer Tools'}
              </span>
              <ChevronDown size={20} style={{ transform: devToolsOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

            <AnimatePresence>
              {devToolsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="founder-dev-body"
                >
                  <div className="founder-welcome">
                    <ShieldCheck size={16} /> {isAr ? '👋 مرحبًا بعودتك أيها المؤسس! وضع المطور مفعّل.' : '👋 Welcome back, Founder! Developer Mode is enabled.'}
                  </div>

                  <div className="dev-tools-grid">
                    <DevButton onClick={() => handleTest('morning')} icon="Sun" label="Test Morning" labelAr="اختبار الصباح" isAr={isAr} />
                    <DevButton onClick={() => handleTest('evening')} icon="Moon" label="Test Evening" labelAr="اختبار المساء" isAr={isAr} />
                    <DevButton onClick={() => handleTest('adhkar')} icon="Hand" label="Test Adhkar" labelAr="اختبار الأذكار" isAr={isAr} />
                    <DevButton onClick={() => handleTest('dua')} icon="HandHeart" label="Test Dua" labelAr="اختبار الدعاء" isAr={isAr} />
                    <DevButton onClick={() => handleTest('hadith')} icon="ScrollText" label="Test Hadith" labelAr="اختبار الحديث" isAr={isAr} />
                    <DevButton onClick={() => handleTest('history')} icon="Landmark" label="Test History" labelAr="اختبار التاريخ" isAr={isAr} />
                    <DevButton onClick={() => handleTest('quiz')} icon="GraduationCap" label="Test Quiz" labelAr="اختبار المسابقة" isAr={isAr} />
                    <DevButton onClick={() => handleTest('streak')} icon="Flame" label="Test Streak" labelAr="اختبار السلسلة" isAr={isAr} />
                    <DevButton onClick={() => handleTest('badge')} icon="Award" label="Test Badge" labelAr="اختبار الشارة" isAr={isAr} />
                    <DevButton onClick={() => handleTest('progress')} icon="TrendingUp" label="Test Progress" labelAr="اختبار التقدم" isAr={isAr} />
                    <DevButton onClick={() => { if (founderVerified) { sendTestNotification(buildNotificationContent('adhkar')); logTest('📲 Generic test sent') } }} icon="Bell" label="Test Notif" labelAr="إشعار تجريبي" isAr={isAr} />
                    <DevButton onClick={handleSendAll} icon="Send" label="Send All" labelAr="إرسال الكل" isAr={isAr} highlight />
                  </div>

                  <div className="dev-tools-row">
                    <button className="btn btn-ghost btn-sm" onClick={handleClearAll}><Trash2 size={14} /> {isAr ? 'مسح الكل' : 'Clear All'}</button>
                    <button className="btn btn-ghost btn-sm" onClick={handleReschedule}><RefreshCw size={14} /> {isAr ? 'إعادة الجدولة' : 'Re-schedule'}</button>
                    <button className="btn btn-ghost btn-sm" onClick={handleShowStatus}><Clipboard size={14} /> {isAr ? 'الحالة' : 'Status'}</button>
                    <button className="btn btn-ghost btn-sm" onClick={handleDiagnostics}><TestTube size={14} /> {isAr ? 'التشخيص' : 'Diagnostics'}</button>
                  </div>

                  {/* Test log */}
                  {testLog.length > 0 && (
                    <div className="dev-test-log">
                      <div className="dev-test-log-title">{isAr ? 'سجل الاختبار' : 'Test Log'}</div>
                      {testLog.map((entry, i) => (
                        <div key={i} className="dev-test-log-entry">
                          <span className="dev-test-log-ts">{entry.ts}</span>
                          <span>{entry.msg}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Diagnostics output */}
                  {diagnostics && (
                    <div className="dev-diagnostics">
                      <div className="dev-diagnostics-title">{isAr ? 'التشخيص' : 'Diagnostics'}</div>
                      <pre className="dev-diagnostics-pre">{JSON.stringify(diagnostics, null, 2)}</pre>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      )}

      {/* Hidden warning for non-founders who somehow reach this URL */}
      {!founderVerified && (
        <Card className="notif-access-denied">
          <ShieldCheck size={24} />
          <p>{isAr ? 'أدوات المطور متاحة فقط لحساب المؤسس.' : 'Developer tools are only available to the Founder account.'}</p>
        </Card>
      )}
    </div>
  )
}

function DevButton({ onClick, icon, label, labelAr, isAr, highlight }) {
  return (
    <button
      className={`dev-tool-btn ${highlight ? 'highlight' : ''}`}
      onClick={onClick}
    >
      <Icon name={icon} size={18} />
      <span>{isAr ? labelAr : label}</span>
    </button>
  )
}
