// Muslim — Language Context (English + Arabic, RTL support)
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../services/storage.js'
import { translations } from './translations.js'

const LANG_KEY = 'lang'
const DEFAULT_LANG = 'en'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const stored = loadJSON(LANG_KEY, null)
    if (stored === 'en' || stored === 'ar') return stored
    return DEFAULT_LANG
  })

  const setLang = useCallback((l) => {
    if (l !== 'en' && l !== 'ar') return
    setLangState(l)
  }, [])

  // Apply <html lang> + dir + persist
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('lang', lang)
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    document.body.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    saveJSON(LANG_KEY, lang)
  }, [lang])

  const t = useMemo(() => {
    const dict = translations[lang] || translations.en
    const fn = (key) => dict[key] ?? translations.en[key] ?? key
    fn.lang = lang
    fn.isRTL = lang === 'ar'
    return fn
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t, isRTL: lang === 'ar', languages: [
      { code: 'en', name: 'English', native: 'English' },
      { code: 'ar', name: 'Arabic', native: 'العربية' }
    ]}),
    [lang, setLang, t]
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within <LanguageProvider>')
  return ctx
}

export default LanguageContext
