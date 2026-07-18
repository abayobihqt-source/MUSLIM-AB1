// AB1 Muslim ThemeSwitcher — compact grid of theme swatches.
// Shows regular themes for everyone + Founder Exclusive Themes for founders.

import { motion } from 'framer-motion'
import { Check, Crown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import { useProfile } from '../context/ProfileContext.jsx'

export default function ThemeSwitcher() {
  const { themes = [], founderThemes = [], theme, setTheme } = useTheme()
  const { isFounder } = useProfile()

  // Regular themes = themes without founderOnly flag
  const regularThemes = themes.filter((t) => !t.founderOnly)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-lg)' }}>
      {/* Regular themes */}
      <ThemeGrid themes={regularThemes} activeTheme={theme} setTheme={setTheme} />

      {/* Founder Exclusive Themes */}
      {isFounder && founderThemes.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, fontSize: '0.88rem', fontWeight: 700, color: '#d4af37' }}>
            <Crown size={16} /> Founder Exclusive Themes
          </div>
          <ThemeGrid themes={founderThemes} activeTheme={theme} setTheme={setTheme} />
        </div>
      )}
    </div>
  )
}

function ThemeGrid({ themes, activeTheme, setTheme }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
        gap: 'var(--gap-sm)',
      }}
    >
      {themes.map((t) => {
        const active = t.key === activeTheme
        return (
          <motion.button
            key={t.key}
            type="button"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => setTheme(t.key)}
            aria-label={`Theme: ${t.name}`}
            aria-pressed={active}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              padding: 'var(--gap-sm)',
              borderRadius: 'var(--radius-md)',
              border: `2px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
              background: 'var(--surface)',
              cursor: 'pointer',
              boxShadow: active ? 'var(--shadow-sm)' : 'none',
            }}
          >
            <span
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 'var(--radius-sm)',
                background: t.preview,
                boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.18)',
              }}
            >
              {active && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid var(--surface)',
                  }}
                >
                  <Check size={12} strokeWidth={3} />
                </motion.span>
              )}
            </span>
            <span
              style={{
                fontSize: '0.76rem',
                fontWeight: 600,
                color: active ? 'var(--primary)' : 'var(--text-soft)',
                textAlign: 'center',
                lineHeight: 1.2,
              }}
            >
              {t.name}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
