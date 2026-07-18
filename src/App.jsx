import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { DataProvider } from './context/DataContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { ProfileProvider } from './context/ProfileContext.jsx'
import { NotificationProvider } from './context/NotificationContext.jsx'
import { useStreak } from './hooks/useStreak.js'
import MainLayout from './layouts/MainLayout.jsx'
import Splash from './components/Splash.jsx'
import PageLoader from './components/PageLoader.jsx'

// Lazy-load ALL pages for smaller initial bundle + faster startup.
// Each page becomes its own chunk loaded on demand.
const Home = lazy(() => import('./pages/Home.jsx'))
const Adhkar = lazy(() => import('./pages/Adhkar.jsx'))
const Hadith = lazy(() => import('./pages/Hadith.jsx'))
const Dua = lazy(() => import('./pages/Dua.jsx'))
const Tasbih = lazy(() => import('./pages/Tasbih.jsx'))
const Names = lazy(() => import('./pages/Names.jsx'))
const Articles = lazy(() => import('./pages/Articles.jsx'))
const Glossary = lazy(() => import('./pages/Glossary.jsx'))
const Manners = lazy(() => import('./pages/Manners.jsx'))
const Prophets = lazy(() => import('./pages/Prophets.jsx'))
const Months = lazy(() => import('./pages/Months.jsx'))
const Favorites = lazy(() => import('./pages/Favorites.jsx'))
const Calendar = lazy(() => import('./pages/Calendar.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))
const Statistics = lazy(() => import('./pages/Statistics.jsx'))
const Notes = lazy(() => import('./pages/Notes.jsx'))
const Search = lazy(() => import('./pages/Search.jsx'))
const Inspiration = lazy(() => import('./pages/Inspiration.jsx'))
const History = lazy(() => import('./pages/History.jsx'))
const HistoryArticle = lazy(() => import('./pages/HistoryArticle.jsx'))
const Timeline = lazy(() => import('./pages/Timeline.jsx'))
const TimelineEvent = lazy(() => import('./pages/TimelineEvent.jsx'))
const FamilyTree = lazy(() => import('./pages/FamilyTree.jsx'))
const Quiz = lazy(() => import('./pages/Quiz.jsx'))
const OfflineAssistant = lazy(() => import('./pages/OfflineAssistant.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Achievements = lazy(() => import('./pages/Achievements.jsx'))
const AskAI = lazy(() => import('./pages/AskAI.jsx'))
const NotificationSettings = lazy(() => import('./pages/NotificationSettings.jsx'))
const FounderMessage = lazy(() => import('./pages/FounderMessage.jsx'))
const Changelog = lazy(() => import('./pages/Changelog.jsx'))
const WhatsNew = lazy(() => import('./pages/WhatsNew.jsx'))
const FounderTools = lazy(() => import('./pages/FounderTools.jsx'))

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Suspense fallback={<PageLoader />}><Home /></Suspense>} />
        <Route path="/adhkar" element={<Suspense fallback={<PageLoader />}><Adhkar /></Suspense>} />
        <Route path="/hadith" element={<Suspense fallback={<PageLoader />}><Hadith /></Suspense>} />
        <Route path="/dua" element={<Suspense fallback={<PageLoader />}><Dua /></Suspense>} />
        <Route path="/tasbih" element={<Suspense fallback={<PageLoader />}><Tasbih /></Suspense>} />
        <Route path="/names" element={<Suspense fallback={<PageLoader />}><Names /></Suspense>} />
        <Route path="/articles" element={<Suspense fallback={<PageLoader />}><Articles /></Suspense>} />
        <Route path="/articles/:id" element={<Suspense fallback={<PageLoader />}><Articles /></Suspense>} />
        <Route path="/glossary" element={<Suspense fallback={<PageLoader />}><Glossary /></Suspense>} />
        <Route path="/manners" element={<Suspense fallback={<PageLoader />}><Manners /></Suspense>} />
        <Route path="/prophets" element={<Suspense fallback={<PageLoader />}><Prophets /></Suspense>} />
        <Route path="/months" element={<Suspense fallback={<PageLoader />}><Months /></Suspense>} />
        <Route path="/favorites" element={<Suspense fallback={<PageLoader />}><Favorites /></Suspense>} />
        <Route path="/calendar" element={<Suspense fallback={<PageLoader />}><Calendar /></Suspense>} />
        <Route path="/settings" element={<Suspense fallback={<PageLoader />}><Settings /></Suspense>} />
        <Route path="/statistics" element={<Suspense fallback={<PageLoader />}><Statistics /></Suspense>} />
        <Route path="/notes" element={<Suspense fallback={<PageLoader />}><Notes /></Suspense>} />
        <Route path="/search" element={<Suspense fallback={<PageLoader />}><Search /></Suspense>} />
        <Route path="/inspiration" element={<Suspense fallback={<PageLoader />}><Inspiration /></Suspense>} />
        <Route path="/history" element={<Suspense fallback={<PageLoader />}><History /></Suspense>} />
        <Route path="/history/:id" element={<Suspense fallback={<PageLoader />}><HistoryArticle /></Suspense>} />
        <Route path="/timeline" element={<Suspense fallback={<PageLoader />}><Timeline /></Suspense>} />
        <Route path="/timeline/:id" element={<Suspense fallback={<PageLoader />}><TimelineEvent /></Suspense>} />
        <Route path="/family-tree" element={<Suspense fallback={<PageLoader />}><FamilyTree /></Suspense>} />
        <Route path="/quiz" element={<Suspense fallback={<PageLoader />}><Quiz /></Suspense>} />
        <Route path="/offline-assistant" element={<Suspense fallback={<PageLoader />}><OfflineAssistant /></Suspense>} />
        <Route path="/profile" element={<Suspense fallback={<PageLoader />}><Profile /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<PageLoader />}><About /></Suspense>} />
        <Route path="/achievements" element={<Suspense fallback={<PageLoader />}><Achievements /></Suspense>} />
        <Route path="/ask-ai" element={<Suspense fallback={<PageLoader />}><AskAI /></Suspense>} />
        <Route path="/notifications" element={<Suspense fallback={<PageLoader />}><NotificationSettings /></Suspense>} />
        <Route path="/founder-message" element={<Suspense fallback={<PageLoader />}><FounderMessage /></Suspense>} />
        <Route path="/changelog" element={<Suspense fallback={<PageLoader />}><Changelog /></Suspense>} />
        <Route path="/whats-new" element={<Suspense fallback={<PageLoader />}><WhatsNew /></Suspense>} />
        <Route path="/founder-tools" element={<Suspense fallback={<PageLoader />}><FounderTools /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<PageLoader />}><Home /></Suspense>} />
      </Route>
    </Routes>
  )
}

function AppInner() {
  const streak = useStreak()
  const [splashVisible, setSplashVisible] = useState(true)
  useEffect(() => {
    const minMs = 1400
    const start = Date.now()
    const dismiss = () => {
      const elapsed = Date.now() - start
      const wait = Math.max(0, minMs - elapsed)
      setTimeout(() => setSplashVisible(false), wait)
    }
    const raf = requestAnimationFrame(() => requestAnimationFrame(dismiss))
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <DataProvider streak={streak}>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
      <Splash visible={splashVisible} />
    </DataProvider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProfileProvider>
          <NotificationProvider>
            <AppInner />
          </NotificationProvider>
        </ProfileProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
