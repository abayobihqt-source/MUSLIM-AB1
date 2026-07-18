// AB1 useLocalStorage hook
// Syncs state to LocalStorage via storage.js and listens for cross-tab updates.

import { useCallback, useEffect, useRef, useState } from 'react'
import { loadJSON, saveJSON, removeKey } from '../services/storage.js'

/**
 * React state hook backed by localStorage.
 *
 * @param {string} key - storage key (will be prefixed with "ab1:")
 * @param {*} initialValue - initial value if nothing stored yet (or function returning initial value)
 * @returns {[*, (value: * | (prev: *) => *)]} [value, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = loadJSON(key, undefined)
    if (stored !== undefined && stored !== null) return stored
    // support lazy initial value
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  // Keep the latest value in a ref so the storage event listener
  // can avoid redundant writes when this tab is the origin.
  const valueRef = useRef(value)
  useEffect(() => {
    valueRef.current = value
  }, [value])

  // Persist on every value change.
  useEffect(() => {
    if (value === undefined) {
      removeKey(key)
    } else {
      saveJSON(key, value)
    }
  }, [key, value])

  // Listen for cross-tab 'storage' events and keep state in sync.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onStorage = (e) => {
      const prefix = 'ab1:'
      if (e.key !== prefix + key) return
      // Only update if the new value differs (avoids loops).
      let parsed
      try {
        parsed = e.newValue ? JSON.parse(e.newValue) : undefined
      } catch {
        parsed = undefined
      }
      if (parsed !== valueRef.current) {
        setValue(parsed ?? (typeof initialValue === 'function' ? initialValue() : initialValue))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  // Stable setter that also accepts an updater function.
  const set = useCallback((next) => {
    setValue((prev) =>
      typeof next === 'function' ? next(prev) : next
    )
  }, [])

  return [value, set]
}

export default useLocalStorage
