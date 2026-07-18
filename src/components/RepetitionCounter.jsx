// AB1 RepetitionCounter — for adhkar dhikr repetition. The whole circular
// button is tappable to increment; an internal ProgressRing fills as
// count/total advances. When count >= total, shows a celebratory check.

import { motion } from 'framer-motion'
import { Check, RotateCcw } from 'lucide-react'
import ProgressRing from './ProgressRing.jsx'
import { useLang } from '../context/LanguageContext.jsx'

/**
 * @param {Object} props
 * @param {number} props.count - current count
 * @param {number} props.total - target count
 * @param {() => void} props.onIncrement
 * @param {() => void} props.onReset
 */
export default function RepetitionCounter({
  count,
  total,
  onIncrement,
  onReset,
}) {
  const { t } = useLang()
  const safeTotal = Math.max(1, Number(total) || 1)
  const safeCount = Math.max(0, Number(count) || 0)
  const done = safeCount >= safeTotal

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--gap-md)',
      }}
    >
      <motion.button
        type="button"
        onClick={onIncrement}
        whileTap={{ scale: 0.94 }}
        whileHover={{ scale: 1.02 }}
        disabled={done}
        aria-label={t('tapToCount')}
        style={{
          position: 'relative',
          width: 160,
          height: 160,
          borderRadius: '50%',
          border: 'none',
          background: 'transparent',
          cursor: done ? 'default' : 'pointer',
          padding: 0,
        }}
      >
        <ProgressRing
          value={safeCount}
          max={safeTotal}
          size={160}
          stroke={12}
          color={done ? 'var(--accent)' : 'var(--primary)'}
          label={done ? '' : String(safeCount)}
          sublabel={done ? '' : `/ ${safeTotal}`}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          {done ? (
            <>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={32} strokeWidth={3} />
              </motion.span>
              <span
                style={{
                  marginTop: 6,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                }}
              >
                {t('complete')}
              </span>
            </>
          ) : (
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--text-soft)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              {t('tapToCount')}
            </span>
          )}
        </div>
      </motion.button>

      <button
        type="button"
        onClick={onReset}
        className="btn btn-ghost"
        aria-label={t('resetCounter')}
        style={{
          fontSize: '0.82rem',
          padding: '0.4rem 0.9rem',
          color: 'var(--text-soft)',
        }}
      >
        <RotateCcw size={14} />
        {t('resetBtn')}
      </button>
    </div>
  )
}
