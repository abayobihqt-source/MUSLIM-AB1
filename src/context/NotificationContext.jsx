// Muslim — Notification Context
// Manages notification settings (per-type enable/disable + times) and
// re-schedules notifications when settings change.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../services/storage.js'
import { scheduleNotification, cancelNotification, cancelAllNotifications, buildNotificationContent } from '../services/notifications.js'

const SETTINGS_KEY = 'notifSettings'

const NOTIFICATION_TYPES = [
  { id: 'morning', label: 'Morning Reminder', labelAr: 'تذكير الصباح', icon: 'Sun', defaultTime: '07:00', deepLink: '#/' },
  { id: 'evening', label: 'Evening Adhkar Reminder', labelAr: 'تذكير أذكار المساء', icon: 'Moon', defaultTime: '18:00', deepLink: '#/adhkar' },
  { id: 'adhkar', label: 'Adhkar Reminder', labelAr: 'تذكير الأذكار', icon: 'Hand', defaultTime: '09:00', deepLink: '#/adhkar' },
  { id: 'dua', label: 'Dua Reminder', labelAr: 'تذكير الدعاء', icon: 'HandHeart', defaultTime: '12:00', deepLink: '#/dua' },
  { id: 'hadith', label: 'Hadith Reminder', labelAr: 'تذكير الحديث', icon: 'ScrollText', defaultTime: '10:00', deepLink: '#/hadith' },
  { id: 'history', label: 'Islamic History Reminder', labelAr: 'تذكير التاريخ الإسلامي', icon: 'Landmark', defaultTime: '15:00', deepLink: '#/history' },
  { id: 'quiz', label: 'Islamic Quiz Reminder', labelAr: 'تذكير المسابقة', icon: 'GraduationCap', defaultTime: '17:00', deepLink: '#/quiz' },
  { id: 'streak', label: 'Daily Streak Reminder', labelAr: 'تذكير السلسلة اليومية', icon: 'Flame', defaultTime: '20:00', deepLink: '#/' },
  { id: 'badge', label: 'Badge Unlocked Notifications', labelAr: 'إشعارات الشارات', icon: 'Award', hasTime: false, deepLink: '#/achievements' },
  { id: 'progress', label: 'Weekly Progress Reminder', labelAr: 'تذكير التقدم الأسبوعي', icon: 'TrendingUp', hasTime: false, deepLink: '#/profile' },
]

const DEFAULT_SETTINGS = {
  // enabled per type
  morning: { enabled: true, time: '07:00' },
  evening: { enabled: true, time: '18:00' },
  adhkar: { enabled: true, time: '09:00' },
  dua: { enabled: false, time: '12:00' },
  hadith: { enabled: true, time: '10:00' },
  history: { enabled: false, time: '15:00' },
  quiz: { enabled: true, time: '17:00' },
  streak: { enabled: true, time: '20:00' },
  badge: { enabled: true },
  progress: { enabled: true },
}

const NotificationContext = createContext(null)

export function NotificationProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const stored = loadJSON(SETTINGS_KEY, null)
    return { ...DEFAULT_SETTINGS, ...(stored || {}) }
  })

  useEffect(() => {
    saveJSON(SETTINGS_KEY, settings)
  }, [settings])

  // Re-schedule all notifications when settings change
  const rescheduleAll = useCallback(() => {
    for (const type of NOTIFICATION_TYPES) {
      const s = settings[type.id]
      if (!s || !s.enabled) {
        cancelNotification(`muslim_notif_${type.id}`)
        continue
      }
      // For badge + progress (no time), we don't schedule daily — they're triggered by events
      if (type.hasTime === false) continue
      const content = buildNotificationContent(type.id)
      scheduleNotification({
        id: `muslim_notif_${type.id}`,
        type: type.id,
        title: content.title,
        message: content.message,
        deepLink: content.deepLink,
        time: s.time
      })
    }
  }, [settings])

  // Re-schedule on settings change (debounced)
  useEffect(() => {
    const t = setTimeout(rescheduleAll, 300)
    return () => clearTimeout(t)
  }, [rescheduleAll])

  const toggleType = useCallback((typeId) => {
    setSettings((prev) => {
      const s = { ...prev }
      s[typeId] = { ...s[typeId], enabled: !s[typeId]?.enabled }
      return s
    })
  }, [])

  const setTime = useCallback((typeId, time) => {
    setSettings((prev) => {
      const s = { ...prev }
      s[typeId] = { ...s[typeId], time }
      return s
    })
  }, [])

  const isTypeEnabled = useCallback((typeId) => {
    return Boolean(settings[typeId]?.enabled)
  }, [settings])

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS)
  }, [])

  const clearAllScheduled = useCallback(() => {
    cancelAllNotifications()
  }, [])

  // Send a badge notification immediately (called when a badge is unlocked)
  const notifyBadgeUnlocked = useCallback((badgeTitle, badgeMessage) => {
    if (!settings.badge?.enabled) return
    const content = buildNotificationContent('badge', { badgeTitle, badgeMessage })
    import('../services/notifications.js').then(({ sendTestNotification }) => {
      sendTestNotification({ type: 'badge', title: content.title, message: content.message, deepLink: content.deepLink })
    })
  }, [settings.badge])

  const value = useMemo(
    () => ({
      settings,
      types: NOTIFICATION_TYPES,
      toggleType,
      setTime,
      isTypeEnabled,
      resetSettings,
      clearAllScheduled,
      rescheduleAll,
      notifyBadgeUnlocked,
    }),
    [settings, toggleType, setTime, isTypeEnabled, resetSettings, clearAllScheduled, rescheduleAll, notifyBadgeUnlocked]
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotifications() {
  const ctx = useContext(NotificationContext)
  if (!ctx) throw new Error('useNotifications must be used within <NotificationProvider>')
  return ctx
}

export { NOTIFICATION_TYPES }
export default NotificationContext
