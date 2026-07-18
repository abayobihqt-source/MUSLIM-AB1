// AB1 SectionCard — a Card with a header row (icon + title + optional
// trailing action) and a body slot. Used on the Home dashboard.

import Card from './Card.jsx'
import Icon from './Icon.jsx'

/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.icon] - lucide icon name
 * @param {React.ReactNode} [props.action]
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
export default function SectionCard({ title, icon, action, children, className }) {
  return (
    <Card className={className} style={{ padding: 0, overflow: 'hidden' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--gap-md)',
          padding: 'var(--gap-md) var(--gap-lg)',
          borderBottom: '1px solid var(--border)',
          background: 'color-mix(in srgb, var(--surface-2) 60%, transparent)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--gap-sm)',
            minWidth: 0,
          }}
        >
          {icon && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                flexShrink: 0,
              }}
            >
              <Icon name={icon} size={18} />
            </span>
          )}
          <h3
            style={{
              margin: 0,
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--text)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </h3>
        </div>
        {action && <div style={{ flexShrink: 0 }}>{action}</div>}
      </div>
      <div style={{ padding: 'var(--gap-lg)' }}>{children}</div>
    </Card>
  )
}
