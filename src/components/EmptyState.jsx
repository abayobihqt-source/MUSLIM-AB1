// AB1 EmptyState — centered "nothing here yet" panel used inside lists
// and grids. Optional action button slot at the bottom.

import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

/**
 * @param {Object} props
 * @param {string} [props.icon='SearchX'] - lucide icon name
 * @param {string} [props.title='Nothing here yet']
 * @param {string} [props.message]
 * @param {React.ReactNode} [props.action]
 */
export default function EmptyState({
  icon = 'SearchX',
  title = 'Nothing here yet',
  message,
  action,
}) {
  return (
    <motion.div
      className="glass"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--gap-xl) var(--gap-lg)',
        gap: 'var(--gap-md)',
        opacity: 0.85,
      }}
    >
      <span
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--surface-2)',
          color: 'var(--text-soft)',
          opacity: 0.7,
        }}
      >
        <Icon name={icon} size={34} />
      </span>
      <div>
        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{title}</h3>
        {message && (
          <p
            className="text-soft"
            style={{ margin: 0, marginTop: 4, fontSize: '0.92rem' }}
          >
            {message}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </motion.div>
  )
}
