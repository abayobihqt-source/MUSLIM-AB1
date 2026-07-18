// AB1 ArabicText — wrapper around .arabic typography class with explicit
// size scaling, RTL direction, and Amiri/Scheherazade font stack.

import { cn } from '../utils/helpers.js'

const SIZE_REM = {
  sm: 1.25,
  md: 1.6,
  lg: 2,
  xl: 2.6,
  '2xl': 3.2,
}

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'sm'|'md'|'lg'|'xl'|'2xl'} [props.size='lg']
 * @param {string} [props.className]
 * @param {Object} [props.styleOverride] - style overrides merged last (won't unset dir/font unless explicitly set)
 */
export default function ArabicText({ children, size = 'lg', className, styleOverride }) {
  const fontSize = SIZE_REM[size] || SIZE_REM.lg
  return (
    <div
      className={cn('arabic', className)}
      dir="rtl"
      style={{
        fontSize: `${fontSize}rem`,
        lineHeight: 2.2,
        fontFamily: 'var(--font-arabic)',
        ...styleOverride,
      }}
    >
      {children}
    </div>
  )
}
