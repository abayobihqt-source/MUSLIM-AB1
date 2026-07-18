// AB1 DataContext
// Single app-wide store: favorites, progress/stats, notes, dailyFlags,
// and derived achievements. Persisted to LocalStorage via useLocalStorage.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { loadJSON, saveJSON } from '../services/storage.js'
import { getTodayKey, daysBetween } from '../utils/date.js'
import { uid } from '../utils/helpers.js'

const FAVORITES_KEY = 'favorites'
const PROGRESS_KEY = 'progress'
const NOTES_KEY = 'notes'
const DAILY_FLAGS_KEY = 'dailyFlags'

const FAVORITE_TYPES = ['adhkar', 'hadith', 'dua', 'articles', 'names']
const READ_TYPES = ['adhkar', 'hadith', 'dua']
const DAILY_TYPES = ['adhkar', 'hadith', 'dua', 'tasbih']

const DEFAULT_FAVORITES = {
  adhkar: [],
  hadith: [],
  dua: [],
  articles: [],
  names: []
}

const DEFAULT_PROGRESS = {
  adhkarRead: [],
  hadithRead: [],
  duasRead: [],
  namesViewed: [],
  totalTasbih: 0,
  daysActive: 0,
  // v2 new stats
  aiQuestionsAsked: 0,
  historyArticlesRead: [],
  timelineEventsVisited: [],
  prophetsViewed: [],
  quizLevelsCompleted: [],
  totalAppTimeSeconds: 0
}

const DEFAULT_DAILY_FLAGS = {
  date: null,
  adhkar: false,
  hadith: false,
  dua: false,
  tasbih: false
}

// ---- Achievements data (created by another agent) -----------------------
// We load it dynamically so the context stays robust even if the data file
// is not present yet during parallel development.
let _achievementsCache = null
async function loadAchievementsData() {
  if (_achievementsCache) return _achievementsCache
  try {
    const mod = await import('../data/achievements.js')
    const list = mod.achievements || mod.default || []
    _achievementsCache = Array.isArray(list) ? list : []
    return _achievementsCache
  } catch (err) {
    console.warn('[ab1:DataContext] achievements data not available yet', err)
    _achievementsCache = []
    return []
  }
}

function computeMetricValue(metric, ctx) {
  const m = String(metric || '').toLowerCase().replace(/[-\s]/g, '')
  switch (m) {
    case 'adhkar':
    case 'adhkarread':
      return (ctx.progress.adhkarRead || []).length
    case 'hadith':
    case 'hadithread':
      return (ctx.progress.hadithRead || []).length
    case 'dua':
    case 'duas':
    case 'duasread':
      return (ctx.progress.duasRead || []).length
    case 'names':
    case 'namesviewed':
      return (ctx.progress.namesViewed || []).length
    case 'tasbih':
    case 'totaltasbih':
      return ctx.progress.totalTasbih || 0
    case 'days':
    case 'daysactive':
      return ctx.progress.daysActive || 0
    case 'currentstreak':
      return (ctx.streak && ctx.streak.current) || 0
    case 'longeststreak':
      return (ctx.streak && ctx.streak.longest) || 0
    case 'streak':
      // ambiguous — prefer current streak
      return (ctx.streak && ctx.streak.current) || 0
    case 'favorites':
    case 'favorite':
    case 'favoritescount':
      return ctx.favoritesCount
    case 'notes':
    case 'notescount':
      return (ctx.notes || []).length
    // v2 new metrics
    case 'aiquestionsasked':
    case 'ai':
      return (ctx.progress.aiQuestionsAsked) || 0
    case 'historyarticlesread':
    case 'history':
      return (ctx.progress.historyArticlesRead || []).length
    case 'quizlevelscompleted':
    case 'quiz':
      return (ctx.progress.quizLevelsCompleted || []).length
    case 'timelinevisited':
      return (ctx.progress.timelineEventsVisited || []).length
    case 'prophetsviewed':
      return (ctx.progress.prophetsViewed || []).length
    case 'isfounder':
      return ctx.isFounder ? 1 : 0
    default:
      return 0
  }
}

// ---- Context -------------------------------------------------------------

const DataContext = createContext(null)

const DEFAULT_STREAK_INFO = { current: 0, longest: 0, daysActive: 0 }

/**
 * App-wide data provider.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {{current:number, longest:number, daysActive:number}} [props.streak]
 *        Optional streak info (typically from useStreak()) so achievements
 *        can be computed against current/longest streak. If not provided,
 *        the provider reads the persisted `ab1:streak` value from
 *        localStorage on demand.
 */
export function DataProvider({ children, streak }) {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, DEFAULT_FAVORITES)
  const [progress, setProgress] = useLocalStorage(PROGRESS_KEY, DEFAULT_PROGRESS)
  const [notes, setNotes] = useLocalStorage(NOTES_KEY, [])
  const [dailyFlags, setDailyFlags] = useLocalStorage(DAILY_FLAGS_KEY, DEFAULT_DAILY_FLAGS)
  const [achievementsDef, setAchievementsDef] = useState([])

  // Resolve streak info: use prop if given, otherwise read from localStorage.
  const streakInfo = useMemo(() => {
    if (streak && (typeof streak.current === 'number' || typeof streak.longest === 'number')) {
      return streak
    }
    const stored = loadJSON('streak', DEFAULT_STREAK_INFO)
    return {
      current: stored?.current || 0,
      longest: stored?.longest || 0,
      daysActive: Array.isArray(stored?.history) ? stored.history.length : 0
    }
  }, [streak])

  // Load achievements definition once.
  useEffect(() => {
    let mounted = true
    loadAchievementsData().then((list) => {
      if (mounted) setAchievementsDef(list)
    })
    return () => { mounted = false }
  }, [])

  // Roll over dailyFlags at day boundary.
  useEffect(() => {
    const today = getTodayKey()
    if (dailyFlags.date !== today) {
      setDailyFlags({ ...DEFAULT_DAILY_FLAGS, date: today })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ---- Favorites ---------------------------------------------------------

  const toggleFavorite = useCallback((type, id) => {
    if (!FAVORITE_TYPES.includes(type) || id == null) return
    setFavorites((prev) => {
      const safe = { ...DEFAULT_FAVORITES, ...prev }
      const arr = Array.isArray(safe[type]) ? safe[type] : []
      const exists = arr.includes(id)
      safe[type] = exists ? arr.filter((x) => x !== id) : [...arr, id]
      return safe
    })
  }, [setFavorites])

  const isFavorite = useCallback((type, id) => {
    if (!FAVORITE_TYPES.includes(type) || id == null) return false
    const arr = Array.isArray(favorites?.[type]) ? favorites[type] : []
    return arr.includes(id)
  }, [favorites])

  const getFavorites = useCallback((type) => {
    if (!FAVORITE_TYPES.includes(type)) return []
    return Array.isArray(favorites?.[type]) ? favorites[type] : []
  }, [favorites])

  const favoritesCount = useMemo(() => {
    if (!favorites) return 0
    return FAVORITE_TYPES.reduce((sum, t) => sum + (Array.isArray(favorites[t]) ? favorites[t].length : 0), 0)
  }, [favorites])

  // ---- Progress / stats --------------------------------------------------

  const markRead = useCallback((type, id) => {
    if (!READ_TYPES.includes(type) || id == null) return
    const fieldMap = { adhkar: 'adhkarRead', hadith: 'hadithRead', dua: 'duasRead' }
    const field = fieldMap[type]
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe[field]) ? safe[field] : []
      if (arr.includes(id)) return safe
      safe[field] = [...arr, id]
      return safe
    })
    // mark today's daily flag
    setDailyFlags((prev) => {
      if (prev?.date !== getTodayKey()) {
        return { ...DEFAULT_DAILY_FLAGS, date: getTodayKey(), [type]: true }
      }
      if (prev[type]) return prev
      return { ...prev, [type]: true }
    })
  }, [setProgress, setDailyFlags])

  const markNameViewed = useCallback((id) => {
    if (id == null) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe.namesViewed) ? safe.namesViewed : []
      if (arr.includes(id)) return safe
      safe.namesViewed = [...arr, id]
      return safe
    })
  }, [setProgress])

  const addTasbih = useCallback((n = 1) => {
    const count = Math.max(0, Math.floor(Number(n) || 0))
    if (count <= 0) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      safe.totalTasbih = (safe.totalTasbih || 0) + count
      return safe
    })
    setDailyFlags((prev) => {
      const today = getTodayKey()
      if (prev?.date !== today) {
        return { ...DEFAULT_DAILY_FLAGS, date: today, tasbih: true }
      }
      if (prev.tasbih) return prev
      return { ...prev, tasbih: true }
    })
  }, [setProgress, setDailyFlags])

  const setDaysActive = useCallback((n) => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      ...prev,
      daysActive: Math.max(0, Math.floor(Number(n) || 0))
    }))
  }, [setProgress])

  // ---- v2 new stat trackers ---------------------------------------------

  const incrementAIQuestions = useCallback(() => {
    setProgress((prev) => ({ ...DEFAULT_PROGRESS, ...prev, aiQuestionsAsked: (prev.aiQuestionsAsked || 0) + 1 }))
  }, [setProgress])

  const markHistoryRead = useCallback((id) => {
    if (id == null) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe.historyArticlesRead) ? safe.historyArticlesRead : []
      if (arr.includes(id)) return safe
      safe.historyArticlesRead = [...arr, id]
      return safe
    })
  }, [setProgress])

  const markTimelineVisited = useCallback((id) => {
    if (id == null) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe.timelineEventsVisited) ? safe.timelineEventsVisited : []
      if (arr.includes(id)) return safe
      safe.timelineEventsVisited = [...arr, id]
      return safe
    })
  }, [setProgress])

  const markProphetViewed = useCallback((id) => {
    if (id == null) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe.prophetsViewed) ? safe.prophetsViewed : []
      if (arr.includes(id)) return safe
      safe.prophetsViewed = [...arr, id]
      return safe
    })
  }, [setProgress])

  const markQuizLevelCompleted = useCallback((levelId) => {
    if (levelId == null) return
    setProgress((prev) => {
      const safe = { ...DEFAULT_PROGRESS, ...prev }
      const arr = Array.isArray(safe.quizLevelsCompleted) ? safe.quizLevelsCompleted : []
      if (arr.includes(levelId)) return safe
      safe.quizLevelsCompleted = [...arr, levelId]
      return safe
    })
  }, [setProgress])

  const addAppTime = useCallback((seconds) => {
    const s = Math.max(0, Math.floor(Number(seconds) || 0))
    if (s <= 0) return
    setProgress((prev) => ({ ...DEFAULT_PROGRESS, ...prev, totalAppTimeSeconds: (prev.totalAppTimeSeconds || 0) + s }))
  }, [setProgress])

  // Track app usage time (accumulate on visibility change + interval)
  useEffect(() => {
    let sessionStart = Date.now()
    let interval
    const flush = () => {
      const elapsed = Math.floor((Date.now() - sessionStart) / 1000)
      if (elapsed > 0) addAppTime(elapsed)
      sessionStart = Date.now()
    }
    const onVis = () => { if (document.visibilityState === 'hidden') flush(); else sessionStart = Date.now() }
    // Flush every 30 seconds so time is recorded even if the user never switches tabs
    interval = setInterval(flush, 30000)
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('beforeunload', flush)
    return () => {
      flush()
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('beforeunload', flush)
    }
  }, [addAppTime])

  // ---- Notes -------------------------------------------------------------

  const addNote = useCallback((title = '', content = '') => {
    const now = Date.now()
    const note = {
      id: uid(),
      title,
      content,
      favorite: false,
      createdAt: now,
      updatedAt: now
    }
    setNotes((prev) => [note, ...(Array.isArray(prev) ? prev : [])])
    return note
  }, [setNotes])

  const updateNote = useCallback((id, updates) => {
    if (id == null) return
    setNotes((prev) =>
      (Array.isArray(prev) ? prev : []).map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
      )
    )
  }, [setNotes])

  const deleteNote = useCallback((id) => {
    if (id == null) return
    setNotes((prev) => (Array.isArray(prev) ? prev : []).filter((n) => n.id !== id))
  }, [setNotes])

  const toggleNoteFavorite = useCallback((id) => {
    if (id == null) return
    setNotes((prev) =>
      (Array.isArray(prev) ? prev : []).map((n) =>
        n.id === id ? { ...n, favorite: !n.favorite, updatedAt: Date.now() } : n
      )
    )
  }, [setNotes])

  // ---- Daily flags -------------------------------------------------------

  const markDaily = useCallback((type) => {
    if (!DAILY_TYPES.includes(type)) return
    setDailyFlags((prev) => {
      const today = getTodayKey()
      if (prev?.date !== today) {
        return { ...DEFAULT_DAILY_FLAGS, date: today, [type]: true }
      }
      if (prev[type]) return prev
      return { ...prev, [type]: true }
    })
  }, [setDailyFlags])

  const todayDailyFlags = useMemo(() => {
    const today = getTodayKey()
    if (dailyFlags?.date === today) {
      return {
        adhkar: !!dailyFlags.adhkar,
        hadith: !!dailyFlags.hadith,
        dua: !!dailyFlags.dua,
        tasbih: !!dailyFlags.tasbih
      }
    }
    return { adhkar: false, hadith: false, dua: false, tasbih: false }
  }, [dailyFlags])

  // ---- Achievements ------------------------------------------------------

  // Detect Founder status by reading the profile email from localStorage.
  // Re-checked on every render (cheap) so it reacts immediately to profile
  // updates performed via the ProfileContext (which writes to the same key).
  const isFounder = useMemo(() => {
    const profile = loadJSON('profile', {})
    return Boolean(profile && typeof profile.email === 'string' && profile.email.trim().toLowerCase() === 'abayobihqt@gmail.com')
  }, [progress, notes, favoritesCount])

  const getAchievements = useCallback(() => {
    const ctx = { progress, notes, favoritesCount, streak: streakInfo, isFounder }
    return achievementsDef.map((a) => {
      const value = computeMetricValue(a.metric, ctx)
      const target = Math.max(1, Number(a.target) || 1)
      const progressPct = Math.min(100, Math.round((value / target) * 100))
      return {
        ...a,
        progress: progressPct,
        value,
        completed: value >= target
      }
    })
  }, [achievementsDef, progress, notes, favoritesCount, streakInfo, isFounder])

  // ---- Derived stats -----------------------------------------------------

  const stats = useMemo(() => ({
    adhkarRead: (progress.adhkarRead || []).length,
    hadithRead: (progress.hadithRead || []).length,
    duasRead: (progress.duasRead || []).length,
    namesViewed: (progress.namesViewed || []).length,
    totalTasbih: progress.totalTasbih || 0,
    daysActive: progress.daysActive || 0,
    favorites: favoritesCount,
    notes: (notes || []).length,
    currentStreak: streakInfo?.current || 0,
    longestStreak: streakInfo?.longest || 0,
    // v2 new
    aiQuestionsAsked: progress.aiQuestionsAsked || 0,
    historyArticlesRead: (progress.historyArticlesRead || []).length,
    timelineEventsVisited: (progress.timelineEventsVisited || []).length,
    prophetsViewed: (progress.prophetsViewed || []).length,
    quizLevelsCompleted: (progress.quizLevelsCompleted || []).length,
    totalAppTimeSeconds: progress.totalAppTimeSeconds || 0
  }), [progress, favoritesCount, notes, streakInfo])

  const value = useMemo(
    () => ({
      // favorites
      favorites,
      toggleFavorite,
      isFavorite,
      getFavorites,
      favoritesCount,
      // progress
      progress,
      stats,
      markRead,
      markNameViewed,
      addTasbih,
      setDaysActive,
      // v2 new trackers
      incrementAIQuestions,
      markHistoryRead,
      markTimelineVisited,
      markProphetViewed,
      markQuizLevelCompleted,
      addAppTime,
      // streak (passed-in or read from storage, for achievements & display)
      streak: streakInfo,
      // notes
      notes,
      addNote,
      updateNote,
      deleteNote,
      toggleNoteFavorite,
      // daily flags
      dailyFlags: todayDailyFlags,
      markDaily,
      // achievements
      achievements: getAchievements(),
      getAchievements,
      // founder
      isFounder
    }),
    [
      favorites, toggleFavorite, isFavorite, getFavorites, favoritesCount,
      progress, stats, markRead, markNameViewed, addTasbih, setDaysActive,
      incrementAIQuestions, markHistoryRead, markTimelineVisited, markProphetViewed, markQuizLevelCompleted, addAppTime,
      streakInfo,
      notes, addNote, updateNote, deleteNote, toggleNoteFavorite,
      todayDailyFlags, markDaily, getAchievements, isFounder
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

/**
 * Access the app-wide data context.
 */
export function useApp() {
  const ctx = useContext(DataContext)
  if (!ctx) {
    throw new Error('useApp must be used within a <DataProvider>')
  }
  return ctx
}

export default DataContext
