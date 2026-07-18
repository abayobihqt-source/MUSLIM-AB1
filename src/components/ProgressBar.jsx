// AB1 ProgressBar — linear animated bar. Uses .progress-style track +
// fill, rounded corners, animated width via framer-motion.

import { motion } from 'framer-motion'

/**
 * @param {Object} props
 * @param {number} props.value
 * @param {number} [props.max=100]
 * @param {string} [props.label] - small label to the left of the value
 * @param {boolean} [props.showValue=true] - show "n/max" or "pct" on the right
 * @param {string} [props.color] - CSS color for the fill (defaults to var(--primary))
 */
export default function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  color,
}) {
  const safeMax = Math.max(1, Number(max) || 1)
  const safeValue = Math.max(0, Number(value) || 0)
  const pct = Math.min(100, Math.max(0, (safeValue / safeMax) * 100))
  const fillColor = color || 'var(--primary)'

  return (
    <div style={{ width: '100%' }}>
      {(label || showValue) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 6,
            fontSize: '0.82rem',
            color: 'var(--text-soft)',
            fontWeight: 600,
          }}
        >
          {label && <span>{label}</span>}
          {showValue && (
            <span>
              {safeValue}
              {max !== 100 && ` / ${safeMax}`}
              {max === 100 && '%'}
            </span>
          )}
        </div>
      )}
      <div
        style={{
          width: '100%',
          height: 8,
          background: 'var(--border)',
          borderRadius: 'var(--radius-pill)',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: fillColor,
            borderRadius: 'var(--radius-pill)',
          }}
        />
      </div>
    </div>
  )
}
