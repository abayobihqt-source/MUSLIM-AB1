// AB1 Badge — achievement medallion. Completed: gold ring + check overlay +
// glow. In-progress: grayscale icon + progress ring around it.

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Icon from './Icon.jsx'
import { useLang } from '../context/LanguageContext.jsx'

const GOLD = '#d4af37'

/**
 * @param {Object} props
 * @param {string} props.icon - lucide icon name
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {boolean} [props.completed=false]
 * @param {number} [props.progress=0] - 0..100 for in-progress ring
 */
export default function Badge({
  icon,
  title,
  description,
  completed = false,
  progress = 0,
}) {
  const { t } = useLang()
  const size = 88
  const stroke = 5
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const safeProgress = Math.max(0, Math.min(100, Number(progress) || 0))
  const offset = circumference * (1 - safeProgress / 100)

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gap-md)',
        padding: 'var(--gap-md)',
      }}
    >
      {/* Medallion */}
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={stroke}
          />
          {/* progress / completed ring */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={completed ? GOLD : 'var(--primary)'}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{
              strokeDashoffset: completed ? 0 : offset,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: stroke + 2,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: completed
              ? `color-mix(in srgb, ${GOLD} 18%, var(--surface))`
              : 'var(--surface-2)',
            color: completed ? GOLD : 'var(--text-soft)',
            boxShadow: completed
              ? `0 0 18px color-mix(in srgb, ${GOLD} 50%, transparent)`
              : 'none',
            filter: completed ? 'none' : 'grayscale(0.4)',
          }}
        >
          <Icon name={icon} size={28} />
        </div>
        {/* Check overlay */}
        {completed && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.15 }}
            style={{
              position: 'absolute',
              bottom: -2,
              right: -2,
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: GOLD,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--surface)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Check size={14} strokeWidth={3} />
          </motion.span>
        )}
      </div>

      {/* Text */}
      <div style={{ minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontWeight: 700,
            color: 'var(--text)',
            fontSize: '0.98rem',
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {description && (
          <div
            className="text-soft"
            style={{ fontSize: '0.82rem', marginTop: 2, lineHeight: 1.4 }}
          >
            {description}
          </div>
        )}
        <div
          style={{
            marginTop: 6,
            fontSize: '0.75rem',
            fontWeight: 700,
            color: completed ? GOLD : 'var(--primary)',
          }}
        >
          {completed ? t('completed') : `${safeProgress}%`}
        </div>
      </div>
    </motion.div>
  )
}
