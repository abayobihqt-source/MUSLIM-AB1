// AB1 ProgressRing — animated SVG circular progress.
// Track uses var(--border), fill uses `color` (defaults to var(--primary)).
// Center shows big `label` + small `sublabel`. Rounded line caps.

import { motion } from 'framer-motion'

/**
 * @param {Object} props
 * @param {number} props.value - current value
 * @param {number} [props.max=100]
 * @param {number} [props.size=120] - diameter in px
 * @param {number} [props.stroke=10] - ring thickness in px
 * @param {string} [props.label] - big center text
 * @param {string} [props.sublabel] - small center text under label
 * @param {string} [props.color] - CSS color for the fill (defaults to var(--primary))
 */
export default function ProgressRing({
  value,
  max = 100,
  size = 120,
  stroke = 10,
  label,
  sublabel,
  color,
}) {
  const safeMax = Math.max(1, Number(max) || 1)
  const safeValue = Math.max(0, Math.min(safeMax, Number(value) || 0))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = safeValue / safeMax
  const offset = circumference * (1 - pct)

  const fillColor = color || 'var(--primary)'

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={fillColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </svg>
      {(label || sublabel) && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            pointerEvents: 'none',
            padding: '0 6px',
          }}
        >
          {label && (
            <span
              style={{
                fontSize: size * 0.24,
                fontWeight: 800,
                color: 'var(--text)',
                lineHeight: 1.1,
              }}
            >
              {label}
            </span>
          )}
          {sublabel && (
            <span
              style={{
                fontSize: size * 0.11,
                color: 'var(--text-soft)',
                marginTop: 2,
                fontWeight: 600,
                letterSpacing: '0.02em',
              }}
            >
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
