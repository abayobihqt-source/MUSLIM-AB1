// Muslim — Safe Area detection hook
// On Android WebView, env(safe-area-inset-bottom) returns 0 in most cases
// because the host app lays out the WebView to avoid system bars. This hook
// detects the real usable bottom space at runtime and exposes it as a CSS
// variable (--app-safe-bottom) that the bottom nav + page content use as a
// fallback on top of env().
//
// Detection strategy:
//  1. Try the standard env(safe-area-inset-bottom) via a probe element.
//  2. Use visualViewport.height vs window.innerHeight to detect system-bar
//     overlap (when they differ, the difference is the system nav height).
//  3. Apply a minimum fallback of 24px for gesture nav / 48px for 3-button nav
//     when running inside an Android WebView (detected via user agent).
//  4. Re-measure on resize / orientationchange / visualViewport resize.

import { useEffect } from 'react'

function detectAndroidWebView() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  // Android WebView user agents contain "wv" or "Version/x.x Chrome" on Android
  return /Android/i.test(ua) && (/; wv\)/i.test(ua) || /Version\/[\d.]+ Chrome/i.test(ua))
}

function probeEnvSafeArea() {
  if (typeof document === 'undefined') return 0
  try {
    const probe = document.createElement('div')
    probe.style.cssText = 'position:fixed;left:-9999px;bottom:0;height:env(safe-area-inset-bottom, 0px);width:0;visibility:hidden;'
    document.body.appendChild(probe)
    const h = parseFloat(getComputedStyle(probe).height) || 0
    document.body.removeChild(probe)
    return h
  } catch {
    return 0
  }
}

function measureVisualViewportGap() {
  if (typeof window === 'undefined' || !window.visualViewport) return 0
  const vv = window.visualViewport
  // When the visualViewport is smaller than window.innerHeight, the gap is
  // approximately the system navigation bar height.
  const gap = window.innerHeight - vv.height
  return gap > 0 ? gap : 0
}

export function useSafeArea() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const isAndroidWebview = detectAndroidWebView()
    // Minimum guaranteed safe-bottom for Android devices.
    // 24px ≈ gesture nav; 48px ≈ 3-button nav. We use 24 as the floor and
    // let the runtime measurements increase it if they detect a larger inset.
    const MIN_ANDROID = isAndroidWebview ? 24 : 0

    function apply() {
      const envInset = probeEnvSafeArea()
      const vvGap = measureVisualViewportGap()
      // Take the maximum of all measurements so we never under-compensate.
      const safeBottom = Math.max(envInset, vvGap, MIN_ANDROID)
      const safeTop = Math.max(probeEnvSafeAreaTop(), MIN_ANDROID > 0 ? 0 : 0)
      const root = document.documentElement
      root.style.setProperty('--app-safe-bottom', `${safeBottom}px`)
      root.style.setProperty('--app-safe-top', `${safeTop}px`)
    }

    function probeEnvSafeAreaTop() {
      try {
        const probe = document.createElement('div')
        probe.style.cssText = 'position:fixed;left:-9999px;top:0;height:env(safe-area-inset-top, 0px);width:0;visibility:hidden;'
        document.body.appendChild(probe)
        const h = parseFloat(getComputedStyle(probe).height) || 0
        document.body.removeChild(probe)
        return h
      } catch {
        return 0
      }
    }

    // Initial apply + listeners
    apply()
    window.addEventListener('resize', apply)
    window.addEventListener('orientationchange', apply)
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', apply)
    }
    // Re-apply after a short delay (WebView sometimes reports insets late)
    const t1 = setTimeout(apply, 300)
    const t2 = setTimeout(apply, 1000)

    return () => {
      window.removeEventListener('resize', apply)
      window.removeEventListener('orientationchange', apply)
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', apply)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])
}

export default useSafeArea
