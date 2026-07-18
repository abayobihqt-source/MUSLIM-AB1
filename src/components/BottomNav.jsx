// Muslim BottomNav — sticky bottom navigation with More menu

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { House as Home, BookOpen, Hand, Sparkles, LayoutGrid as Grid } from 'lucide-react'
import Modal from './Modal.jsx'
import Icon from './Icon.jsx'
import { cn } from '../utils/helpers.js'
import { useLang } from '../context/LanguageContext.jsx'

const PRIMARY_NAV = [
  { to: '/', labelKey: 'home', icon: Home, exact: true },
  { to: '/adhkar', labelKey: 'adhkar', icon: BookOpen },
  { to: '/tasbih', labelKey: 'tasbih', icon: Hand, fab: true },
  { to: '/names', labelKey: 'names', icon: Sparkles },
  { to: '__more__', labelKey: 'more', icon: Grid, more: true },
]

// Routes surfaced inside the "More" sheet.
const MORE_ROUTES = [
  { to: '/ask-ai', labelKey: 'askAI', icon: 'Sparkles' },
  { to: '/offline-assistant', labelKey: 'offlineAssistant', icon: 'MessageCircle' },
  { to: '/history', labelKey: 'history', icon: 'Landmark' },
  { to: '/timeline', labelKey: 'timeline', icon: 'Clock' },
  { to: '/family-tree', labelKey: 'familyTree', icon: 'GitBranch' },
  { to: '/quiz', labelKey: 'quiz', icon: 'GraduationCap' },
  { to: '/profile', labelKey: 'profile', icon: 'User' },
  { to: '/achievements', labelKey: 'achievements', icon: 'Award' },
  { to: '/hadith', labelKey: 'hadithPage', icon: 'ScrollText' },
  { to: '/dua', labelKey: 'duaPage', icon: 'HandHeart' },
  { to: '/articles', labelKey: 'articles', icon: 'Newspaper' },
  { to: '/glossary', labelKey: 'glossary', icon: 'BookMarked' },
  { to: '/manners', labelKey: 'manners', icon: 'HeartHandshake' },
  { to: '/prophets', labelKey: 'prophets', icon: 'Users' },
  { to: '/months', labelKey: 'months', icon: 'CalendarDays' },
  { to: '/favorites', labelKey: 'favorites', icon: 'Heart' },
  { to: '/calendar', labelKey: 'calendar', icon: 'Calendar' },
  { to: '/statistics', labelKey: 'statistics', icon: 'ChartColumn' },
  { to: '/notes', labelKey: 'notes', icon: 'StickyNote' },
  { to: '/about', labelKey: 'about', icon: 'Info' },
  { to: '/notifications', labelKey: 'notifications', label: 'Notifications', icon: 'Bell' },
  { to: '/settings', labelKey: 'settings', icon: 'Settings' },
  { to: '/inspiration', labelKey: 'inspiration', icon: 'Lightbulb' },
]

export default function BottomNav() {
  const location = useLocation()
  const [moreOpen, setMoreOpen] = useState(false)
  const { t } = useLang()

  const isActive = (to, exact) => {
    if (exact) return location.pathname === to
    return location.pathname === to || location.pathname.startsWith(to + '/')
  }

  return (
    <>
      <nav
        className="bottom-nav"
      >
        {PRIMARY_NAV.map((item) => {
          const active = !item.more && isActive(item.to, item.exact)
          const IconCmp = item.icon

          if (item.fab) {
            // Center FAB
            return (
              <Link
                key={item.to}
                to={item.to}
                className="bottom-nav__item"
                style={{
                  flex: '0 0 auto',
                  width: 56,
                  height: 56,
                  marginTop: -18,
                  borderRadius: '50%',
                  background: 'var(--primary)',
                  color: '#fff',
                  boxShadow: 'var(--shadow-md)',
                  border: 'none',
                  alignItems: 'center',
                }}
                aria-label={t(item.labelKey)}
              >
                <IconCmp size={24} strokeWidth={2.4} />
              </Link>
            )
          }

          if (item.more) {
            // "More" opens the explore sheet — render as a button to avoid
            // any router navigation.
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => setMoreOpen(true)}
                className={cn('bottom-nav__item')}
                style={{
                  color: 'var(--text-soft)',
                  cursor: 'pointer',
                  background: 'transparent',
                  border: 'none',
                }}
                aria-label={t('more')}
              >
                <IconCmp size={22} style={{ color: 'var(--text-soft)' }} />
                <span style={{ color: 'var(--text-soft)' }}>{t(item.labelKey)}</span>
              </button>
            )
          }

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn('bottom-nav__item', active && 'bottom-nav__item--active')}
              style={{
                color: active ? 'var(--primary)' : 'var(--text-soft)',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
              aria-label={t(item.labelKey)}
            >
              <IconCmp size={22} style={{ color: active ? 'var(--primary)' : 'var(--text-soft)' }} />
              <span style={{ color: active ? 'var(--primary)' : 'var(--text-soft)' }}>
                {t(item.labelKey)}
              </span>
            </Link>
          )
        })}
      </nav>

      <Modal
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        title={t('explore')}
        size="md"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
            gap: 'var(--gap-sm)',
          }}
        >
          {MORE_ROUTES.map((r, i) => {
            const active = isActive(r.to, false)
            return (
              <motion.div
                key={r.to}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: i * 0.025 }}
              >
                <Link
                  to={r.to}
                  onClick={() => setMoreOpen(false)}
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--gap-xs)',
                    padding: 'var(--gap-md) var(--gap-sm)',
                    textAlign: 'center',
                    color: 'var(--text)',
                    textDecoration: 'none',
                    borderColor: active ? 'var(--primary)' : 'var(--border)',
                    background: active
                      ? 'color-mix(in srgb, var(--primary) 8%, var(--surface))'
                      : 'var(--surface)',
                  }}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 'var(--radius-md)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                    }}
                  >
                    <Icon name={r.icon} size={20} />
                  </span>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--text)',
                    }}
                  >
                    {t(r.labelKey)}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Modal>
    </>
  )
}
