import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import BottomNav from '../components/BottomNav.jsx'
import { useSafeArea } from '../hooks/useSafeArea.js'
import { consumePendingDeepLink } from '../services/notifications.js'

export default function MainLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useSafeArea()

  // Scroll to top on route change
  useEffect(() => {
    const main = document.getElementById('main-scroll')
    if (main) main.scrollTo({ top: 0, behavior: 'instant' })
    else window.scrollTo(0, 0)
  }, [pathname])

  // Consume pending deep link on app focus (set by native notification tap)
  useEffect(() => {
    const checkDeepLink = () => {
      const link = consumePendingDeepLink()
      if (link) {
        // link is a hash route like "#/adhkar" or "#/hadith"
        if (link.startsWith('#')) {
          navigate(link.slice(1))
        } else if (link.startsWith('/')) {
          navigate(link)
        }
      }
    }
    // Check on mount + on visibility change (app brought to foreground)
    checkDeepLink()
    document.addEventListener('visibilitychange', checkDeepLink)
    window.addEventListener('focus', checkDeepLink)
    return () => {
      document.removeEventListener('visibilitychange', checkDeepLink)
      window.removeEventListener('focus', checkDeepLink)
    }
  }, [navigate])

  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      <Navbar />
      <main id="main-scroll" className="app-main">
        <div className="app-container">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </>
  )
}
