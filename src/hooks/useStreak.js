// AB1 useStreak hook
// Manages the user's daily login streak.
// Persisted shape: { current, longest, lastLogin, history: ["YYYY-MM-DD", ...] }

import { useCallback, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../services/storage.js'
import { getTodayKey, daysBetween } from '../utils/date.js'

const STREAK_KEY = 'streak'

const DEFAULT_STREAK = {
  current: 0,
  longest: 0,
  lastLogin: null,
  history: []
}

/**
 * Compute the daily streak state.
 * On mount:
 *   - if lastLogin is yesterday  -> current += 1 (continue streak)
 *   - if lastLogin is today      -> keep (idempotent)
 *   - if lastLogin is older      -> current = 0 (broken streak), then checkIn() will restart
 *
 * @returns {{current:number, longest:number, weeklyProgress:number, monthlyProgress:number, daysActive:number, checkIn:Function, streak:object}}
 */
export function useStreak() {
  const [streak, setStreak] = useState(() => {
    const stored = loadJSON(STREAK_KEY, DEFAULT_STREAK)
    return { ...DEFAULT_STREAK, ...stored }
  })

  // Recompute on mount based on lastLogin.
  useEffect(() => {
    const today = getTodayKey()
    setStreak((prev) => {
      let next = { ...prev }

      // normalize history to a unique array (no duplicates)
      const history = Array.isArray(prev.history) ? [...prev.history] : []

      if (prev.lastLogin === today) {
        // Already checked in today. Ensure today is in history.
        if (!history.includes(today)) history.push(today)
        next.history = history
        // current/longest unchanged
      } else if (prev.lastLogin) {
        const gap = daysBetween(prev.lastLogin, today)
        if (gap === 1) {
          // Continued streak: yesterday -> today
          next.current = (prev.current || 0) + 1
        } else if (gap > 1) {
          // Streak broken
          next.current = 1 // today counts as the first day of a new streak
        }
        // gap <= 0 (future/invalid) -> leave current as-is
        if (!history.includes(today)) history.push(today)
        next.history = history
        next.lastLogin = today
      } else {
        // First ever check-in
        next.current = 1
        next.lastLogin = today
        if (!history.includes(today)) history.push(today)
        next.history = history
      }

      next.longest = Math.max(next.longest || 0, next.current || 0)
      saveJSON(STREAK_KEY, next)
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Persist whenever streak changes (outside the mount effect).
  useEffect(() => {
    saveJSON(STREAK_KEY, streak)
  }, [streak])

  /**
   * Idempotent check-in for today.
   * Returns true if this call registered a new check-in, false if already done.
   */
  const checkIn = useCallback(() => {
    const today = getTodayKey()
    let registered = false
    setStreak((prev) => {
      if (prev.lastLogin === today) {
        // Already checked in today; ensure history has today.
        const history = Array.isArray(prev.history) ? [...prev.history] : []
        if (!history.includes(today)) {
          history.push(today)
          return { ...prev, history }
        }
        return prev
      }

      const history = Array.isArray(prev.history) ? [...prev.history] : []
      let current = prev.current || 0
      if (prev.lastLogin) {
        const gap = daysBetween(prev.lastLogin, today)
        if (gap === 1) current = current + 1
        else if (gap > 1) current = 1
        // gap <= 0 shouldn't happen normally
      } else {
        current = 1
      }

      if (!history.includes(today)) history.push(today)
      registered = true

      const longest = Math.max(prev.longest || 0, current)
      return { current, longest, lastLogin: today, history }
    })
    return registered
  }, [])

  // weeklyProgress: count of check-ins in the last 7 days (0-7)
  const weeklyProgress = useMemo(() => {
    if (!Array.isArray(streak.history)) return 0
    const today = new Date()
    let count = 0
    for (let i = 0; i < 7; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (streak.history.includes(getTodayKey(d))) count++
    }
    return count
  }, [streak.history])

  // monthlyProgress: count of check-ins in the last 31 days (0-31)
  const monthlyProgress = useMemo(() => {
    if (!Array.isArray(streak.history)) return 0
    const today = new Date()
    let count = 0
    for (let i = 0; i < 31; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      if (streak.history.includes(getTodayKey(d))) count++
    }
    return count
  }, [streak.history])

  const daysActive = Array.isArray(streak.history) ? streak.history.length : 0

  return {
    current: streak.current || 0,
    longest: streak.longest || 0,
    weeklyProgress,
    monthlyProgress,
    daysActive,
    checkIn,
    streak
  }
}

export default useStreak
