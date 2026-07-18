// AB1 Tabs — horizontal tab bar. Active tab uses --primary background +
// --surface text. A framer-motion layoutId pill animates between tabs.
// On mobile the container scrolls horizontally (hidden scrollbar).

import { motion } from 'framer-motion'
import Icon from './Icon.jsx'
import { cn } from '../utils/helpers.js'

/**
 * @param {Object} props
 * @param {{id: string, label: string, icon?: string}[]} [props.tabs=[]]
 * @param {string} props.active - id of active tab
 * @param {(id: string) => void} props.onChange
 * @param {boolean} [props.scrollable=true]
 */
export default function Tabs({ tabs = [], active, onChange, scrollable = true }) {
  return (
    <div
      className={cn(scrollable && 'scroll-area')}
      style={{
        display: 'flex',
        gap: 'var(--gap-xs)',
        padding: '4px',
        background: 'color-mix(in srgb, var(--surface-2) 70%, transparent)',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border)',
        width: 'fit-content',
        maxWidth: '100%',
        ...(scrollable
          ? { overflowX: 'auto', scrollbarWidth: 'none' }
          : { flexWrap: 'wrap' }),
      }}
    >
      {tabs.map((t) => {
        const isActive = t.id === active
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={cn('btn')}
            style={{
              position: 'relative',
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              background: 'transparent',
              color: isActive ? 'var(--surface)' : 'var(--text-soft)',
              borderColor: 'transparent',
              boxShadow: 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              overflow: 'visible',
              zIndex: 1,
            }}
          >
            {isActive && (
              <motion.span
                layoutId="tab-active-pill"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--primary)',
                  boxShadow: 'var(--shadow-sm)',
                  zIndex: -1,
                }}
              />
            )}
            {t.icon && (
              <Icon
                name={t.icon}
                size={16}
                style={{
                  verticalAlign: '-2px',
                  color: isActive ? 'var(--surface)' : 'var(--text-soft)',
                }}
              />
            )}
            <span>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}
