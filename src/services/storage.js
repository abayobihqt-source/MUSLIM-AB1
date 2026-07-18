// AB1 LocalStorage service
// All keys are prefixed with `ab1:` to namespace app data.
// Every operation is wrapped in try/catch so the app never crashes on
// storage failures (private mode, quota, serialization, etc.).

const PREFIX = 'ab1:'

function withPrefix(key) {
  if (!key) return PREFIX
  return key.startsWith(PREFIX) ? key : PREFIX + key
}

/**
 * Load a JSON-serializable value from localStorage.
 * @param {string} key
 * @param {*} fallback - returned when the key is missing or parsing fails
 * @returns {*}
 */
export function loadJSON(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(withPrefix(key))
    if (raw === null || raw === undefined) return fallback
    return JSON.parse(raw)
  } catch (err) {
    console.warn(`[ab1:storage] loadJSON failed for "${key}"`, err)
    return fallback
  }
}

/**
 * Persist a JSON-serializable value to localStorage.
 * @param {string} key
 * @param {*} value
 * @returns {boolean} true on success
 */
export function saveJSON(key, value) {
  try {
    window.localStorage.setItem(withPrefix(key), JSON.stringify(value))
    return true
  } catch (err) {
    console.warn(`[ab1:storage] saveJSON failed for "${key}"`, err)
    return false
  }
}

/**
 * Remove a single key from localStorage.
 * @param {string} key
 */
export function removeKey(key) {
  try {
    window.localStorage.removeItem(withPrefix(key))
    return true
  } catch (err) {
    console.warn(`[ab1:storage] removeKey failed for "${key}"`, err)
    return false
  }
}

/**
 * Remove ALL ab1: prefixed keys (does not touch other apps' data).
 */
export function clearAll() {
  try {
    const toRemove = []
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i)
      if (k && k.startsWith(PREFIX)) toRemove.push(k)
    }
    toRemove.forEach((k) => window.localStorage.removeItem(k))
    return true
  } catch (err) {
    console.warn('[ab1:storage] clearAll failed', err)
    return false
  }
}

export default { loadJSON, saveJSON, removeKey, clearAll }
