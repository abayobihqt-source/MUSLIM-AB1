// AB1 ThemeContext
// Provides theme (palette), mode (light/dark), and font-size management.
// Five premium themes are defined inline and also mirrored in styles/themes.css
// as `[data-theme="..."][data-mode="..."]` blocks so the UI looks right even
// before JS hydrates.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import { loadJSON, saveJSON } from '../services/storage.js'

// ----- Theme definitions -------------------------------------------------
// Each theme has a `light` and `dark` variable map. The `dark` boolean marks
// themes that are designed dark-first (used for the settings page badge).

const THEMES = [
  {
    key: 'emerald',
    name: 'Emerald Mosque',
    dark: false,
    preview: 'linear-gradient(135deg, #0f7c66 0%, #34d399 100%)',
    lightVars: {
      '--bg': '#f4faf7',
      '--bg-soft': '#ecfdf5',
      '--surface': '#ffffff',
      '--surface-2': '#f0fdf4',
      '--text': '#0f2e26',
      '--text-soft': '#4b6b62',
      '--primary': '#0f7c66',
      '--primary-soft': '#d1fae5',
      '--accent': '#14b8a6',
      '--border': '#d4e9e2',
      '--shadow': 'rgba(15, 124, 102, 0.12)'
    },
    darkVars: {
      '--bg': '#0b1f1a',
      '--bg-soft': '#0f2e26',
      '--surface': '#122c25',
      '--surface-2': '#163a31',
      '--text': '#ecfdf5',
      '--text-soft': '#9fc7bb',
      '--primary': '#34d399',
      '--primary-soft': '#064e3b',
      '--accent': '#5eead4',
      '--border': '#1f4a3e',
      '--shadow': 'rgba(0, 0, 0, 0.50)'
    }
  },
  {
    key: 'kaaba',
    name: 'Kaaba Black & Gold',
    dark: true,
    preview: 'linear-gradient(135deg, #0a0a0a 0%, #d4af37 100%)',
    lightVars: {
      '--bg': '#faf6ee',
      '--bg-soft': '#f3ecdb',
      '--surface': '#fffefb',
      '--surface-2': '#f5efe1',
      '--text': '#1a1a1a',
      '--text-soft': '#5a5247',
      '--primary': '#1a1a1a',
      '--primary-soft': '#efe6cf',
      '--accent': '#d4af37',
      '--border': '#e2d8be',
      '--shadow': 'rgba(26, 26, 26, 0.10)'
    },
    darkVars: {
      '--bg': '#0a0a0a',
      '--bg-soft': '#141414',
      '--surface': '#161616',
      '--surface-2': '#1d1d1d',
      '--text': '#f5e9c8',
      '--text-soft': '#b8a878',
      '--primary': '#d4af37',
      '--primary-soft': '#2a2118',
      '--accent': '#f0d27a',
      '--border': '#2a2418',
      '--shadow': 'rgba(0, 0, 0, 0.60)'
    }
  },
  {
    key: 'midnight',
    name: 'Midnight Blue',
    dark: true,
    preview: 'linear-gradient(135deg, #0e3a5f 0%, #5eead4 100%)',
    lightVars: {
      '--bg': '#f3f7fb',
      '--bg-soft': '#e3edf6',
      '--surface': '#ffffff',
      '--surface-2': '#eaf1f8',
      '--text': '#0b1f33',
      '--text-soft': '#4a6075',
      '--primary': '#0e3a5f',
      '--primary-soft': '#cfe1ee',
      '--accent': '#1e6091',
      '--border': '#d2dfea',
      '--shadow': 'rgba(14, 58, 95, 0.12)'
    },
    darkVars: {
      '--bg': '#060d18',
      '--bg-soft': '#0a1626',
      '--surface': '#0e1c2e',
      '--surface-2': '#122339',
      '--text': '#e2eaf3',
      '--text-soft': '#8aa3bd',
      '--primary': '#5eead4',
      '--primary-soft': '#0e3a5f',
      '--accent': '#38bdf8',
      '--border': '#1b2e44',
      '--shadow': 'rgba(0, 0, 0, 0.55)'
    }
  },
  {
    key: 'desert',
    name: 'Desert Sand',
    dark: false,
    preview: 'linear-gradient(135deg, #c2a878 0%, #b45309 100%)',
    lightVars: {
      '--bg': '#faf5ec',
      '--bg-soft': '#f5ecd9',
      '--surface': '#fffdf8',
      '--surface-2': '#f3ead4',
      '--text': '#3a2a16',
      '--text-soft': '#7a6346',
      '--primary': '#c2a878',
      '--primary-soft': '#ede2cb',
      '--accent': '#b45309',
      '--border': '#e2d4b3',
      '--shadow': 'rgba(180, 83, 9, 0.10)'
    },
    darkVars: {
      '--bg': '#1a1410',
      '--bg-soft': '#241b13',
      '--surface': '#2a1f15',
      '--surface-2': '#342718',
      '--text': '#f5ecd9',
      '--text-soft': '#c2a878',
      '--primary': '#d4b27a',
      '--primary-soft': '#3a2a16',
      '--accent': '#f59e0b',
      '--border': '#3a2c1a',
      '--shadow': 'rgba(0, 0, 0, 0.55)'
    }
  },
  {
    key: 'ramadan',
    name: 'Ramadan Night',
    dark: true,
    preview: 'linear-gradient(135deg, #2a1a3d 0%, #f0c14b 100%)',
    lightVars: {
      '--bg': '#f6f1fb',
      '--bg-soft': '#ece0f5',
      '--surface': '#ffffff',
      '--surface-2': '#f3eaf8',
      '--text': '#2a1a3d',
      '--text-soft': '#5a4670',
      '--primary': '#6b4ba8',
      '--primary-soft': '#ddd0ee',
      '--accent': '#c084fc',
      '--border': '#e0d4ec',
      '--shadow': 'rgba(106, 75, 168, 0.14)'
    },
    darkVars: {
      '--bg': '#140a1f',
      '--bg-soft': '#1f1030',
      '--surface': '#261638',
      '--surface-2': '#2e1c44',
      '--text': '#efe3fb',
      '--text-soft': '#b89dd6',
      '--primary': '#f0c14b',
      '--primary-soft': '#2a1a3d',
      '--accent': '#c084fc',
      '--border': '#36204f',
      '--shadow': 'rgba(0, 0, 0, 0.55)'
    }
  },
  // ===== FOUNDER EXCLUSIVE THEMES (only shown to founder) =====
  {
    key: 'emerald-royal',
    name: 'Emerald Royal',
    dark: true,
    founderOnly: true,
    preview: 'linear-gradient(135deg, #052e26 0%, #d4af37 100%)',
    lightVars: {
      '--bg': '#f0faf6', '--bg-soft': '#e0f5ec', '--surface': '#ffffff', '--surface-2': '#eaf7f0',
      '--text': '#052e26', '--text-soft': '#3a6b5a', '--primary': '#052e26', '--primary-soft': '#d0f0e0',
      '--accent': '#d4af37', '--border': '#c8e6d5', '--shadow': 'rgba(5,46,38,0.12)'
    },
    darkVars: {
      '--bg': '#021a14', '--bg-soft': '#052e26', '--surface': '#063528', '--surface-2': '#084536',
      '--text': '#e8f5ee', '--text-soft': '#7cbfa0', '--primary': '#d4af37', '--primary-soft': '#052e26',
      '--accent': '#f0c14b', '--border': '#0a5040', '--shadow': 'rgba(0,0,0,0.60)'
    }
  },
  {
    key: 'midnight-gold',
    name: 'Midnight Gold',
    dark: true,
    founderOnly: true,
    preview: 'linear-gradient(135deg, #0a0e27 0%, #d4af37 100%)',
    lightVars: {
      '--bg': '#f5f7fb', '--bg-soft': '#e8edf5', '--surface': '#ffffff', '--surface-2': '#eaf0f8',
      '--text': '#0a0e27', '--text-soft': '#4a5075', '--primary': '#0a0e27', '--primary-soft': '#d4d8e8',
      '--accent': '#d4af37', '--border': '#c8d0e0', '--shadow': 'rgba(10,14,39,0.12)'
    },
    darkVars: {
      '--bg': '#060818', '--bg-soft': '#0a0e27', '--surface': '#0e1330', '--surface-2': '#141a3a',
      '--text': '#e8eaf6', '--text-soft': '#8a92b8', '--primary': '#d4af37', '--primary-soft': '#0a0e27',
      '--accent': '#f0c14b', '--border': '#1a2050', '--shadow': 'rgba(0,0,0,0.60)'
    }
  },
  {
    key: 'kaaba-black',
    name: 'Kaaba Black',
    dark: true,
    founderOnly: true,
    preview: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
    lightVars: {
      '--bg': '#f8f8f8', '--bg-soft': '#eee', '--surface': '#fff', '--surface-2': '#f5f5f5',
      '--text': '#000', '--text-soft': '#555', '--primary': '#000', '--primary-soft': '#e0e0e0',
      '--accent': '#666', '--border': '#ddd', '--shadow': 'rgba(0,0,0,0.10)'
    },
    darkVars: {
      '--bg': '#000', '--bg-soft': '#0a0a0a', '--surface': '#111', '--surface-2': '#1a1a1a',
      '--text': '#f5f5f5', '--text-soft': '#999', '--primary': '#fff', '--primary-soft': '#222',
      '--accent': '#888', '--border': '#2a2a2a', '--shadow': 'rgba(0,0,0,0.80)'
    }
  },
  {
    key: 'madinah-green',
    name: 'Madinah Green',
    dark: false,
    founderOnly: true,
    preview: 'linear-gradient(135deg, #1a7a3e 0%, #5cb85c 100%)',
    lightVars: {
      '--bg': '#f0f8f0', '--bg-soft': '#e0f0e0', '--surface': '#ffffff', '--surface-2': '#eaf5ea',
      '--text': '#1a3a1a', '--text-soft': '#4a6b4a', '--primary': '#1a7a3e', '--primary-soft': '#c8e8c8',
      '--accent': '#5cb85c', '--border': '#c0dcc0', '--shadow': 'rgba(26,122,62,0.10)'
    },
    darkVars: {
      '--bg': '#0a1a0a', '--bg-soft': '#102510', '--surface': '#143020', '--surface-2': '#1a3a28',
      '--text': '#e8f5e8', '--text-soft': '#7ab87a', '--primary': '#5cb85c', '--primary-soft': '#1a3a1a',
      '--accent': '#8fd48f', '--border': '#1f4530', '--shadow': 'rgba(0,0,0,0.55)'
    }
  },
  {
    key: 'paradise',
    name: 'Paradise',
    dark: true,
    founderOnly: true,
    preview: 'linear-gradient(135deg, #1a5c3a 0%, #f0c14b 50%, #5cb85c 100%)',
    lightVars: {
      '--bg': '#f5fff0', '--bg-soft': '#e8f5e0', '--surface': '#ffffff', '--surface-2': '#f0f8e8',
      '--text': '#1a3a1a', '--text-soft': '#4a6b4a', '--primary': '#1a5c3a', '--primary-soft': '#c8e8c8',
      '--accent': '#f0c14b', '--border': '#c0dcc0', '--shadow': 'rgba(26,92,58,0.10)'
    },
    darkVars: {
      '--bg': '#0a2010', '--bg-soft': '#102818', '--surface': '#0e3020', '--surface-2': '#143828',
      '--text': '#e8f5e8', '--text-soft': '#7ab87a', '--primary': '#5cb85c', '--primary-soft': '#0e3020',
      '--accent': '#f0c14b', '--border': '#1a4530', '--shadow': 'rgba(0,0,0,0.55)'
    }
  },
  // ===== HIDDEN THEME (secret — unlocked via 7-tap on About logo) =====
  {
    key: 'ab1-legacy',
    name: 'AB1 Legacy',
    dark: true,
    hidden: true,
    preview: 'linear-gradient(135deg, #000 0%, #d4af37 50%, #0f7c66 100%)',
    lightVars: {
      '--bg': '#0a0a0a', '--bg-soft': '#141414', '--surface': '#1a1a1a', '--surface-2': '#222',
      '--text': '#f0c14b', '--text-soft': '#d4af37', '--primary': '#0f7c66', '--primary-soft': '#1a2a25',
      '--accent': '#d4af37', '--border': '#2a2a2a', '--shadow': 'rgba(0,0,0,0.70)'
    },
    darkVars: {
      '--bg': '#000', '--bg-soft': '#0a0a0a', '--surface': '#141414', '--surface-2': '#1c1c1c',
      '--text': '#f0c14b', '--text-soft': '#b8a878', '--primary': '#0f7c66', '--primary-soft': '#1a2a25',
      '--accent': '#d4af37', '--border': '#2a2a2a', '--shadow': 'rgba(0,0,0,0.80)'
    }
  }
]

const THEME_KEY = 'theme'
const MODE_KEY = 'mode'
const FONT_SIZE_KEY = 'fontSize'

const DEFAULT_THEME = 'emerald'
const DEFAULT_MODE = 'light'
const DEFAULT_FONT_SIZE = 16

// ----- Context ------------------------------------------------------------

const ThemeContext = createContext(null)

function getThemeByKey(key) {
  return THEMES.find((t) => t.key === key) || THEMES[0]
}

function resolveInitialMode(themeKey) {
  const stored = loadJSON(MODE_KEY, null)
  if (stored === 'light' || stored === 'dark') return stored
  // default to the theme's native mode
  const t = getThemeByKey(themeKey)
  return t && t.dark ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => loadJSON(THEME_KEY, DEFAULT_THEME))
  const [mode, setModeState] = useState(() => resolveInitialMode(loadJSON(THEME_KEY, DEFAULT_THEME)))
  const [fontSize, setFontSizeState] = useState(() => loadJSON(FONT_SIZE_KEY, DEFAULT_FONT_SIZE))

  // Apply theme + mode variables + attributes whenever they change.
  useEffect(() => {
    const t = getThemeByKey(theme)
    const vars = mode === 'dark' ? t.darkVars : t.lightVars
    const root = document.documentElement
    // clear any previously set theme variables to avoid leaking across themes
    const allVarNames = new Set(
      THEMES.flatMap((th) => [
        ...Object.keys(th.lightVars),
        ...Object.keys(th.darkVars)
      ])
    )
    allVarNames.forEach((name) => root.style.removeProperty(name))
    // apply the chosen set
    Object.entries(vars).forEach(([name, value]) => {
      root.style.setProperty(name, value)
    })
    // attribute hooks (used by themes.css fallback rules too)
    if (document.body) {
      document.body.setAttribute('data-theme', theme)
      document.body.setAttribute('data-mode', mode)
    }
    root.setAttribute('data-theme', theme)
    root.setAttribute('data-mode', mode)
  }, [theme, mode])

  // Font size scaling
  useEffect(() => {
    const size = Math.max(12, Math.min(24, Number(fontSize) || DEFAULT_FONT_SIZE))
    document.documentElement.style.setProperty('--app-font-size', `${size}px`)
  }, [fontSize])

  // Persist
  useEffect(() => { saveJSON(THEME_KEY, theme) }, [theme])
  useEffect(() => { saveJSON(MODE_KEY, mode) }, [mode])
  useEffect(() => { saveJSON(FONT_SIZE_KEY, fontSize) }, [fontSize])

  const setTheme = useCallback((key) => {
    setThemeState(key)
    // when switching to a dark-first theme for the first time, follow its native mode
    // only if the user hasn't explicitly picked a mode this session (kept simple: don't override)
  }, [])

  const setMode = useCallback((m) => {
    if (m !== 'light' && m !== 'dark') return
    setModeState(m)
  }, [])

  const setFontSize = useCallback((n) => {
    setFontSizeState(Math.max(12, Math.min(24, Number(n) || DEFAULT_FONT_SIZE)))
  }, [])

  const resetSettings = useCallback(() => {
    setThemeState(DEFAULT_THEME)
    setModeState(DEFAULT_MODE)
    setFontSizeState(DEFAULT_FONT_SIZE)
  }, [])

  // Provide the themes array (with stable, public fields) for the settings page.
  // Excludes hidden themes (those are activated via the secret 7-tap).
  const themesPublic = useMemo(
    () =>
      THEMES.filter((t) => !t.hidden).map((t) => ({
        key: t.key,
        name: t.name,
        preview: t.preview,
        dark: t.dark,
        founderOnly: t.founderOnly || false
      })),
    []
  )

  // Founder-only themes (for the Founder Exclusive Themes section)
  const founderThemes = useMemo(
    () => THEMES.filter((t) => t.founderOnly).map((t) => ({
      key: t.key, name: t.name, preview: t.preview, dark: t.dark
    })),
    []
  )

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      fontSize,
      setFontSize,
      resetSettings,
      themes: themesPublic,
      founderThemes
    }),
    [theme, setTheme, mode, setMode, fontSize, setFontSize, resetSettings, themesPublic, founderThemes]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * Access the theme context.
 * @returns {{
 *   theme: string,
 *   setTheme: (k: string) => void,
 *   mode: 'light'|'dark',
 *   setMode: (m: 'light'|'dark') => void,
 *   fontSize: number,
 *   setFontSize: (n: number) => void,
 *   resetSettings: () => void,
 *   themes: {key:string, name:string, preview:string, dark:boolean}[]
 * }}
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>')
  }
  return ctx
}

export default ThemeContext
