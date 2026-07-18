// AB1 StatCard — small KPI tile: colored icon chip, big animated number,
// label below. Uses a lightweight count-up effect on value change.

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

/**
 * Small count-up hook: animates from the previously displayed number to
 * the new value over ~600ms using requestAnimationFrame.
 */
function useCountUp(value, duration = 600) {
  const [display, setDisplay] = useState(0)
  const fromRef = useRef(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const target = Number(value) || 0
    const from = fromRef.current
    if (from === target) {
      setDisplay(target)
      return
    }
    const start = performance.now()
    cancelAnimationFrame(rafRef.current)
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3)
      const next = from + (target - from) * eased
      setDisplay(next)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        fromRef.current = target
        setDisplay(target)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [value, duration])

  return display
}

/**
 * @param {Object} props
 * @param {string} props.icon - lucide icon name
 * @param {string} props.label
 * @param {number} props.value
 * @param {string} [props.color] - CSS color for the icon chip (defaults to var(--primary))
 * @param {string} [props.suffix] - appended to the value (e.g. "x", " days")
 */
export default function StatCard({ icon, label, value, color, suffix }) {
  const display = useCountUp(value)
  const chipColor = color || 'var(--primary)'

  return (
    <motion.div
      className="card glass"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{ padding: 'var(--gap-md)' }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-md)',
          background: `color-mix(in srgb, ${chipColor} 16%, transparent)`,
          color: chipColor,
          marginBottom: 'var(--gap-sm)',
        }}
      >
        <Icon name={icon} size={20} />
      </span>
      <div
        style={{
          fontSize: '1.6rem',
          fontWeight: 800,
          color: 'var(--text)',
          lineHeight: 1.1,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {Math.round(display).toLocaleString('en-US')}
        {suffix && <span style={{ fontSize: '1rem', fontWeight: 600, marginInlineStart: 2 }}>{suffix}</span>}
      </div>
      <div
        className="text-soft"
        style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: 2 }}
      >
        {label}
      </div>
    </motion.div>
  )
}
