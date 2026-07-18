// AB1 PageHeader — title + subtitle + optional leading icon chip and
// trailing action slot. Fades in on mount via framer-motion.

import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.icon] - lucide icon name
 * @param {React.ReactNode} [props.action] - trailing action (button, link, etc.)
 */
export default function PageHeader({ title, subtitle, icon, action }) {
  return (
    <motion.header
      className="page-header"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 'var(--gap-md)',
        marginBottom: 'var(--gap-lg)',
        flexWrap: 'wrap',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-md)', minWidth: 0 }}>
        {icon && (
          <span
            className="glass"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              borderRadius: 'var(--radius-md)',
              color: 'var(--primary)',
              flexShrink: 0,
            }}
          >
            <Icon name={icon} size={22} />
          </span>
        )}
        <div style={{ minWidth: 0 }}>
          <h1 className="page-title" style={{ margin: 0 }}>{title}</h1>
          {subtitle && (
            <p className="page-subtitle" style={{ margin: 0, marginTop: 2 }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </motion.header>
  )
}
