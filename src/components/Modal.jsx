// AB1 Modal — full-screen overlay with backdrop blur, centered glass card.
// AnimatePresence drives backdrop fade + card scale/fade. Closes on
// backdrop click and Esc. Body scrolls (max-height 70vh). Footer slot.

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '../utils/helpers.js'
import { useLang } from '../context/LanguageContext.jsx'

const SIZE_WIDTHS = {
  sm: 420,
  md: 560,
  lg: 760,
  xl: 920,
}

/**
 * @param {Object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {string} [props.title]
 * @param {React.ReactNode} props.children
 * @param {React.ReactNode} [props.footer]
 * @param {'sm'|'md'|'lg'|'xl'} [props.size='md']
 */
export default function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) {
  const { t } = useLang()
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose && onClose()
    }
    window.addEventListener('keydown', onKey)
    // lock body scroll while modal is open
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  const maxWidth = SIZE_WIDTHS[size] || SIZE_WIDTHS.md

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--gap-md)',
            background: 'color-mix(in srgb, var(--bg) 50%, rgba(0,0,0,0.45))',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title || t('dialog')}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={cn('glass-strong')}
            style={{
              width: '100%',
              maxWidth,
              maxHeight: '88vh',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            {title && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--gap-md)',
                  padding: 'var(--gap-md) var(--gap-lg)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{title}</h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('close')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-pill)',
                    color: 'var(--text-soft)',
                    cursor: 'pointer',
                  }}
                >
                  <X size={20} />
                </button>
              </div>
            )}
            <div
              className="scroll-area"
              style={{
                padding: 'var(--gap-lg)',
                maxHeight: '70vh',
                overflowY: 'auto',
              }}
            >
              {children}
            </div>
            {footer && (
              <div
                style={{
                  padding: 'var(--gap-md) var(--gap-lg)',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: 'var(--gap-sm)',
                }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
