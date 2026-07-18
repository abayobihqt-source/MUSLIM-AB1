// AB1 Muslim — Application Splash Screen
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PARTICLES = Array.from({ length: 12 })

export default function Splash({ visible, onDone, minDuration = 1600 }) {
  const [internalVisible, setInternalVisible] = useState(true)

  useEffect(() => {
    if (visible) {
      setInternalVisible(true)
      return
    }
    const t = setTimeout(() => {
      setInternalVisible(false)
      if (onDone) onDone()
    }, 80)
    return () => clearTimeout(t)
  }, [visible, onDone])

  useEffect(() => {
    const t = setTimeout(() => {}, minDuration)
    return () => clearTimeout(t)
  }, [minDuration])

  return (
    <AnimatePresence>
      {internalVisible && (
        <motion.div
          className="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className="splash-bg" />
          <div className="splash-glow" />
          <div className="splash-particles" aria-hidden="true">
            {PARTICLES.map((_, i) => (
              <motion.span
                key={i}
                className="splash-particle"
                initial={{ opacity: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.7, 0],
                  y: [0, -120 - (i % 5) * 20],
                  x: [0, (i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8)]
                }}
                transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
                style={{ left: `${10 + (i * 6) % 80}%`, bottom: `${8 + (i % 3) * 12}%` }}
              />
            ))}
          </div>
          <motion.div
            className="splash-ring"
            initial={{ rotate: 0, opacity: 0.5 }}
            animate={{ rotate: 360, opacity: 0.35 }}
            transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, opacity: { duration: 1 } }}
          />
          <div className="splash-content">
            <motion.div
              className="splash-logo"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="splash-logo-inner">
                <svg viewBox="0 0 64 64" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 44 16 A 18 18 0 1 0 44 48 A 14 14 0 1 1 44 16 Z" fill="white"/>
                  <circle cx="50" cy="22" r="2.5" fill="#fbbf24"/>
                </svg>
              </div>
            </motion.div>
            <motion.h1
              className="splash-brand"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              AB1 Muslim
            </motion.h1>
            <motion.p
              className="splash-tagline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Premium Islamic Companion
            </motion.p>
            <motion.div
              className="splash-loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <span className="splash-dot" />
              <span className="splash-dot" />
              <span className="splash-dot" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
