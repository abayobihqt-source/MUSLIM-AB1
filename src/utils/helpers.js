// AB1 generic helpers

import { getDayOfYear } from './date.js'

/**
 * Join truthy class names into a single string.
 * @param {...(string|false|null|undefined)} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Deterministic daily pick from an array.
 * Uses day-of-year so the selected item changes once per day.
 * @template T
 * @param {T[]} arr
 * @param {number} [dayOffset=0] - shift the day used for selection (e.g. -1 for yesterday)
 * @returns {T|null} - returns null if array is empty
 */
export function getDailyItem(arr, dayOffset = 0) {
  if (!Array.isArray(arr) || arr.length === 0) return null
  const doy = getDayOfYear() + dayOffset
  const idx = ((doy % arr.length) + arr.length) % arr.length
  return arr[idx]
}

/**
 * Pick a random item from an array.
 * @template T
 * @param {T[]} arr
 * @returns {T|null}
 */
export function randomItem(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null
  return arr[Math.floor(Math.random() * arr.length)]
}

/**
 * Share text using the Web Share API if available, otherwise copy to clipboard.
 * @param {string} text
 * @returns {Promise<boolean>} true if shared or copied successfully
 */
export async function shareText(text) {
  if (typeof navigator === 'undefined') return false
  try {
    if (navigator.share) {
      await navigator.share({ text })
      return true
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
    // Legacy fallback
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (err) {
    console.warn('[ab1:helpers] shareText failed', err)
    return false
  }
}

/**
 * Format a number with thousands separators.
 * @param {number} n
 * @returns {string}
 */
export function formatNumber(n) {
  if (typeof n !== 'number' || isNaN(n)) return '0'
  return n.toLocaleString('en-US')
}

/**
 * Truncate a string to maxLen characters, appending an ellipsis.
 * @param {string} str
 * @param {number} maxLen
 * @returns {string}
 */
export function truncate(str, maxLen = 120) {
  if (!str) return ''
  if (str.length <= maxLen) return str
  return str.slice(0, maxLen - 1).trimEnd() + '…'
}

/**
 * Generate a short unique id (good enough for client-side notes, etc.).
 * @returns {string}
 */
export function uid() {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8)
  )
}

/**
 * Clamp a number between min and max.
 */
export function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max)
}

export default {
  cn,
  getDailyItem,
  randomItem,
  shareText,
  formatNumber,
  truncate,
  uid,
  clamp
}
