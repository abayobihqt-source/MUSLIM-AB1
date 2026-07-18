// AB1 Card — rounded surface, optionally glassmorphic, with optional
// hover-lift when used as an interactive element (onClick provided).

import { cn } from '../utils/helpers.js'

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 * @param {boolean} [props.glass=true] - apply .glass overlay on top of .card
 * @param {React.ElementType} [props.as='div'] - tag or component to render as
 * @param {Function} [props.onClick] - when provided, card becomes interactive (hover-lift + cursor pointer)
 * @param {Object} [props.style] - additional inline styles (merged with interactive style when applicable)
 * @param {Object} [props.rest] - any other props forwarded to the underlying element
 */
export default function Card({
  children,
  className = '',
  glass = true,
  as: Comp = 'div',
  onClick,
  style,
  ...rest
}) {
  const interactive = typeof onClick === 'function'
  const interactiveStyle = interactive
    ? { cursor: 'pointer', willChange: 'transform' }
    : null
  return (
    <Comp
      className={cn('card', glass && 'glass', interactive && 'card-interactive', className)}
      onClick={onClick}
      style={interactiveStyle ? { ...interactiveStyle, ...style } : style}
      {...rest}
    >
      {children}
    </Comp>
  )
}
