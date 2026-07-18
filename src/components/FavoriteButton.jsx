// AB1 FavoriteButton — heart toggle wired to DataContext favorites.
// Filled (red) when favorited, outline otherwise. Tap to toggle.

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { cn } from '../utils/helpers.js'

/**
 * @param {Object} props
 * @param {'adhkar'|'hadith'|'dua'|'articles'|'names'} props.type
 * @param {string|number} props.id
 * @param {number} [props.size=22]
 * @param {string} [props.className]
 */
export default function FavoriteButton({ type, id, size = 22, className }) {
  const { isFavorite, toggleFavorite } = useApp()
  const { t } = useLang()
  const active = isFavorite(type, id)

  return (
    <motion.button
      type="button"
      aria-label={active ? t('removeFromFavorites') : t('addToFavorites')}
      aria-pressed={active}
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      onClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        toggleFavorite(type, id)
      }}
      className={cn(className)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size + 12,
        height: size + 12,
        borderRadius: 'var(--radius-pill)',
        color: active ? '#ef4444' : 'var(--text-soft)',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      <Heart
        size={size}
        fill={active ? '#ef4444' : 'none'}
        strokeWidth={2}
      />
    </motion.button>
  )
}
