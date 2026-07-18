// AB1 ListLoader — shimmer skeleton placeholder cards for list/grid
// loading states. Uses the .shimmer class from global.css.

/**
 * @param {Object} props
 * @param {number} [props.count=4]
 */
export default function ListLoader({ count = 4 }) {
  const items = Array.from({ length: Math.max(1, count) })
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 'var(--gap-md)',
      }}
    >
      {items.map((_, i) => (
        <div
          key={i}
          className="card"
          style={{
            padding: 'var(--gap-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--gap-sm)',
          }}
        >
          <div
            className="shimmer"
            style={{ height: 20, width: '60%', borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ height: 12, width: '90%', borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ height: 12, width: '75%', borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ height: 32, width: 90, borderRadius: 8, marginTop: 6 }}
          />
        </div>
      ))}
    </div>
  )
}
