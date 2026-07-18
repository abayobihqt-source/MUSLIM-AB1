// AB1 SearchBar — controlled input with a leading Search icon and a
// clear (X) button when there is a value. No debounce (caller decides).

import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '../utils/helpers.js'
import { useLang } from '../context/LanguageContext.jsx'

/**
 * @param {Object} props
 * @param {string} props.value
 * @param {(v: string) => void} props.onChange
 * @param {string} [props.placeholder='Search...']
 * @param {boolean} [props.autoFocus=false]
 */
export default function SearchBar({
  value,
  onChange,
  placeholder,
  autoFocus = false,
}) {
  const { t } = useLang()
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus()
  }, [autoFocus])

  return (
    <div
      className={cn('input')}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--gap-sm)',
        padding: '0.5rem 0.85rem',
      }}
    >
      <Search size={18} style={{ color: 'var(--text-soft)', flexShrink: 0 }} />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || t('searchPlaceholder')}
        style={{
          flex: 1,
          minWidth: 0,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text)',
          fontSize: '1rem',
        }}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t('clearSearch')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            borderRadius: 'var(--radius-pill)',
            color: 'var(--text-soft)',
            flexShrink: 0,
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
