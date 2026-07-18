// Muslim — Notification Service
// =============================================================================
//  This service manages scheduling and sending notifications on Android.
//
//  ── Architecture ───────────────────────────────────────────────────────────
//  The Muslim PWA runs inside an Android WebView. True native notifications
//  require a JS bridge injected by the host Android app. This service detects
//  that bridge (`window.AndroidNotifications`) and calls native methods. When
//  running in a regular browser (no bridge), it falls back to a localStorage-
//  based simulation + the browser Notification API for testing.
//
//  ── The JS Bridge contract ─────────────────────────────────────────────────
//  The host Android app must inject `window.AndroidNotifications` with:
//    .isSupported() → boolean
//    .scheduleNotification({ id, type, title, message, time, deepLink }) → void
//    .cancelNotification(id) → void
//    .cancelAll() → void
//    .getAllScheduled() → string (JSON array)
//    .sendTestNotification({ type, title, message, deepLink }) → void
//    .getDiagnostics() → string (JSON)
//
//  ── Deep linking ───────────────────────────────────────────────────────────
//  When the user taps a notification, the native side launches the app with
//  the deepLink as the URL hash (e.g. file:///...index.html#/adhkar). Since
//  the app uses HashRouter, the hash IS the route — navigation is automatic.
//  For item-specific deep links (e.g. a specific hadith), the native side
//  also sets localStorage 'ab1:pendingDeepLink' with extra context.
// =============================================================================

import {
  adhkarNotifications, duaNotifications, hadithNotifications,
  historyNotifications, quizNotifications, streakNotifications,
  badgeNotifications, progressNotifications,
  morningNotifications, eveningNotifications
} from '../data/notificationContent.js'

// ----- Bridge detection -----------------------------------------------------

/**
 * Check if the native Android notification bridge is available.
 * The bridge is injected by the host Android app via
 * webView.addJavascriptInterface(bridge, "AndroidNotifications").
 *
 * We check for the presence of the object + at least the sendTestNotification
 * method (the minimum required for immediate notifications). We do NOT require
 * isSupported() to return true because some bridge implementations omit it.
 * @returns {boolean}
 */
export function isNativeSupported() {
  if (typeof window === 'undefined') return false
  const bridge = window.AndroidNotifications
  if (!bridge) return false
  // The critical method for "Send Test Notification" — must exist.
  if (typeof bridge.sendTestNotification !== 'function') return false
  // If isSupported() exists, respect it; otherwise assume supported.
  if (typeof bridge.isSupported === 'function') {
    try { return Boolean(bridge.isSupported()) } catch { return true }
  }
  return true
}

/**
 * Check if the browser Notification API is available (for testing fallback).
 * @returns {boolean}
 */
export function isBrowserNotificationSupported() {
  return typeof window !== 'undefined' && 'Notification' in window
}

/**
 * Overall notification capability: native bridge OR browser API.
 */
export function isNotificationSupported() {
  return isNativeSupported() || isBrowserNotificationSupported()
}

// ----- Random content picker (avoids immediate repeats) ---------------------

const lastPicked = {}

function pickRandom(arr, key) {
  if (!Array.isArray(arr) || arr.length === 0) return null
  let idx
  let attempts = 0
  do {
    idx = Math.floor(Math.random() * arr.length)
    attempts++
  } while (lastPicked[key] === idx && arr.length > 1 && attempts < 5)
  lastPicked[key] = idx
  return { ...arr[idx], _index: idx }
}

// ----- Content builders (one per notification type) -------------------------

/**
 * Build the notification payload for a given type.
 * @param {string} type — 'morning'|'evening'|'adhkar'|'dua'|'hadith'|'history'|'quiz'|'streak'|'badge'|'progress'
 * @param {Object} [opts] — optional overrides (e.g. { badgeTitle } for badge notifications)
 * @returns {{ title:string, message:string, deepLink:string, itemId?:string }}
 */
export function buildNotificationContent(type, opts = {}) {
  switch (type) {
    case 'morning': {
      const m = pickRandom(morningNotifications, 'morning') || morningNotifications[0]
      return { title: m.title, message: m.message, deepLink: '#/' }
    }
    case 'evening': {
      const e = pickRandom(eveningNotifications, 'evening') || eveningNotifications[0]
      return { title: e.title, message: e.message, deepLink: '#/adhkar' }
    }
    case 'adhkar': {
      const a = pickRandom(adhkarNotifications, 'adhkar') || adhkarNotifications[0]
      return {
        title: '📿 ذِكْرُ اللَّهِ',
        message: `${a.arabic}\n${a.transliteration || ''}\n${a.translation || ''}`.trim(),
        deepLink: '#/adhkar',
        itemId: a.id
      }
    }
    case 'dua': {
      const d = pickRandom(duaNotifications, 'dua') || duaNotifications[0]
      return {
        title: '🤲 دُعَاء',
        message: `${d.arabic}\n${d.translation || ''}`.trim(),
        deepLink: '#/dua',
        itemId: d.id
      }
    }
    case 'hadith': {
      const h = pickRandom(hadithNotifications, 'hadith') || hadithNotifications[0]
      return {
        title: '📖 حَدِيث',
        message: `قال رسول الله ﷺ:\n«${h.arabic}»\n${h.translation || ''}\n— ${h.narrator}، ${h.source}`,
        deepLink: '#/hadith',
        itemId: h.id
      }
    }
    case 'history': {
      const hi = pickRandom(historyNotifications, 'history') || historyNotifications[0]
      return {
        title: hi.title,
        message: hi.message,
        deepLink: `#/history/${hi.articleId}`,
        itemId: hi.articleId
      }
    }
    case 'quiz': {
      const q = pickRandom(quizNotifications, 'quiz') || quizNotifications[0]
      return { title: '🏆 الْمُسَابِقَة', message: q.message, deepLink: '#/quiz' }
    }
    case 'streak': {
      const s = pickRandom(streakNotifications, 'streak') || streakNotifications[0]
      return { title: '🔥 سِلْسِلَتُكَ', message: s.message, deepLink: '#/' }
    }
    case 'badge': {
      const b = pickRandom(badgeNotifications, 'badge') || badgeNotifications[0]
      return {
        title: opts.badgeTitle || b.title,
        message: opts.badgeMessage || b.message,
        deepLink: '#/achievements'
      }
    }
    case 'progress': {
      const p = pickRandom(progressNotifications, 'progress') || progressNotifications[0]
      return { title: '📊 الْأُسْبُوعِيّ', message: p.message, deepLink: '#/profile' }
    }
    default:
      return { title: 'Muslim', message: 'ذكر الله', deepLink: '#/' }
  }
}

// ----- Scheduling API --------------------------------------------------------

const NOTIF_ID_PREFIX = 'muslim_notif_'

/**
 * Schedule a notification via the native bridge (or browser fallback).
 * @param {Object} params
 * @param {string} params.type — notification type
 * @param {string} params.title — notification title
 * @param {string} params.message — notification body
 * @param {string} params.deepLink — hash route to open on tap
 * @param {string} [params.time] — HH:MM format for daily reminders (e.g. "07:00")
 * @param {number} [params.delayMs] — delay in ms for one-time notifications
 * @param {string} [params.id] — optional explicit id
 * @returns {string} the notification id
 */
export function scheduleNotification({ type, title, message, deepLink, time, delayMs, id }) {
  const notifId = id || `${NOTIF_ID_PREFIX}${type}_${Date.now()}`
  const payload = { id: notifId, type, title, message, deepLink, time, delayMs }

  if (isNativeSupported()) {
    try {
      window.AndroidNotifications.scheduleNotification(JSON.stringify(payload))
    } catch (e) {
      console.warn('[notifications] native schedule failed:', e)
    }
  } else {
    // Browser fallback — store in localStorage for diagnostics
    try {
      const scheduled = JSON.parse(localStorage.getItem('ab1:scheduledNotifs') || '[]')
      scheduled.push(payload)
      localStorage.setItem('ab1:scheduledNotifs', JSON.stringify(scheduled))
    } catch {}
  }
  return notifId
}

/**
 * Cancel a scheduled notification by id.
 */
export function cancelNotification(id) {
  if (isNativeSupported()) {
    try { window.AndroidNotifications.cancelNotification(id) } catch {}
  } else {
    try {
      const scheduled = JSON.parse(localStorage.getItem('ab1:scheduledNotifs') || '[]')
      const filtered = scheduled.filter((n) => n.id !== id)
      localStorage.setItem('ab1:scheduledNotifs', JSON.stringify(filtered))
    } catch {}
  }
}

/**
 * Cancel all scheduled notifications.
 */
export function cancelAllNotifications() {
  if (isNativeSupported()) {
    try { window.AndroidNotifications.cancelAll() } catch {}
  }
  try { localStorage.removeItem('ab1:scheduledNotifs') } catch {}
}

/**
 * Get all scheduled notifications (for diagnostics).
 * @returns {Array}
 */
export function getAllScheduled() {
  if (isNativeSupported()) {
    try {
      return JSON.parse(window.AndroidNotifications.getAllScheduled() || '[]')
    } catch { return [] }
  }
  try {
    return JSON.parse(localStorage.getItem('ab1:scheduledNotifs') || '[]')
  } catch { return [] }
}

/**
 * Send an immediate test notification.
 * @returns {{ success: boolean, method: string, error?: string }}
 */
export function sendTestNotification({ type, title, message, deepLink }) {
  const payload = JSON.stringify({ type: type || 'test', title: title || 'Muslim', message: message || 'Test notification', deepLink: deepLink || '#/' })

  // 1. Native Android bridge (the primary path in WebView)
  if (isNativeSupported()) {
    try {
      window.AndroidNotifications.sendTestNotification(payload)
      return { success: true, method: 'native' }
    } catch (e) {
      console.warn('[notifications] native test failed:', e)
      return { success: false, method: 'native', error: String(e?.message || e) }
    }
  }

  // 2. Browser Notification API (for testing in a regular browser)
  if (isBrowserNotificationSupported() && Notification.permission === 'granted') {
    try {
      const n = new Notification(title || 'Muslim', {
        body: message || 'Test notification',
        data: { deepLink: deepLink || '#/' }
      })
      n.onclick = () => {
        try { localStorage.setItem('ab1:pendingDeepLink', deepLink || '#/') } catch {}
        window.focus()
        n.close()
      }
      return { success: true, method: 'browser' }
    } catch (e) {
      console.warn('[notifications] browser test failed:', e)
      return { success: false, method: 'browser', error: String(e?.message || e) }
    }
  }

  // 3. No bridge + no permission — log and report
  console.log('[notifications] (no bridge) ', title, ':', message, '→', deepLink)
  return { success: false, method: 'none', error: 'No notification bridge available. Run inside the Android WebView app.' }
}

/**
 * Request browser notification permission (for testing in browser mode).
 */
export async function requestBrowserPermission() {
  if (!isBrowserNotificationSupported()) return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

/**
 * Get diagnostics info for the Developer Tools panel.
 * @returns {Object}
 */
export function getDiagnostics() {
  const diag = {
    nativeBridge: isNativeSupported(),
    browserAPI: isBrowserNotificationSupported(),
    browserPermission: isBrowserNotificationSupported() ? Notification.permission : 'n/a',
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 120) : 'unknown',
    scheduled: getAllScheduled().length,
    contentCounts: {
      adhkar: adhkarNotifications.length,
      dua: duaNotifications.length,
      hadith: hadithNotifications.length,
      history: historyNotifications.length,
      quiz: quizNotifications.length,
      streak: streakNotifications.length,
      badge: badgeNotifications.length,
      progress: progressNotifications.length,
      morning: morningNotifications.length,
      evening: eveningNotifications.length
    }
  }
  if (isNativeSupported()) {
    try {
      diag.nativeDiagnostics = JSON.parse(window.AndroidNotifications.getDiagnostics?.() || '{}')
    } catch {
      diag.nativeDiagnostics = { error: 'failed to fetch' }
    }
  }
  return diag
}

// ----- Deep link handling ----------------------------------------------------

/**
 * Read and clear a pending deep link (set by the native side when a
 * notification is tapped). Returns the route hash (e.g. "#/adhkar") or null.
 * @returns {string|null}
 */
export function consumePendingDeepLink() {
  try {
    const link = localStorage.getItem('ab1:pendingDeepLink')
    if (link) {
      localStorage.removeItem('ab1:pendingDeepLink')
      return link
    }
  } catch {}
  return null
}

/**
 * Set a pending deep link (used internally by the browser fallback).
 */
export function setPendingDeepLink(route) {
  try { localStorage.setItem('ab1:pendingDeepLink', route) } catch {}
}

export default {
  isNativeSupported, isBrowserNotificationSupported, isNotificationSupported,
  buildNotificationContent, scheduleNotification, cancelNotification,
  cancelAllNotifications, getAllScheduled, sendTestNotification,
  requestBrowserPermission, getDiagnostics, consumePendingDeepLink, setPendingDeepLink
}
