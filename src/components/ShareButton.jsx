// AB1 ShareButton — invokes shareText() (Web Share API → clipboard →
// legacy fallback). Shows a transient "Copied!" tooltip on success.

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2 } from 'lucide-react'
import { shareText } from '../utils/helpers.js'
import { cn } from '../utils/helpers.js'
import { useLang } from '../context/LanguageContext.jsx'

/**
 * @param {Object} props
 * @param {string} props.text - text to share / copy
 * @param {string} [props.title='AB1 Muslim']
 * @param {number} [props.size=20]
 * @param {string} [props.className]
 */
export default function ShareButton({ text, title = 'AB1 Muslim', size = 20, className }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const ok = await shareText(text)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    }
  }

  return (
    <span style={{ position: 'relative', display: 'inline-flex' }}>
      <motion.button
        type="button"
        aria-label={t('share')}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.06 }}
        onClick={handleShare}
        className={cn(className)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: size + 14,
          height: size + 14,
          borderRadius: 'var(--radius-pill)',
          color: 'var(--text-soft)',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
        }}
        title={title}
      >
        <Share2 size={size} />
      </motion.button>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: 6,
              padding: '0.25rem 0.6rem',
              background: 'var(--primary)',
              color: 'var(--surface)',
              borderRadius: 'var(--radius-pill)',
              fontSize: '0.72rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              boxShadow: 'var(--shadow-md)',
              pointerEvents: 'none',
              zIndex: 20,
            }}
          >
            {t('copiedExclaim')}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}
