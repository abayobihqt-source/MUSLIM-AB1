// Muslim — Prophet Family Tree page
// Generation-rows tree of the prophets with a details Modal on click.

import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { prophetTree, prophetDetails } from '../data/prophetTree.js'
import { useLang } from '../context/LanguageContext.jsx'
import { useApp } from '../context/DataContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import EmptyState from '../components/EmptyState.jsx'

const { nodes } = prophetTree

export default function FamilyTreePage() {
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(null) // prophet node id
  const { markProphetViewed } = useApp()

  // Group nodes by generation, in tree order.
  const generations = useMemo(() => {
    const max = nodes.reduce((m, n) => Math.max(m, n.generation || 0), 0)
    const out = []
    for (let g = 0; g <= max; g++) {
      const row = nodes
        .filter((n) => (n.generation || 0) === g)
        // stable order: by parent's position in the previous generation, else by name
      out.push(row)
    }
    return out
  }, [])

  // When searching, mark matching node IDs + their ancestor chain so the
  // user can still see the lineage context.
  const matchSet = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    const direct = new Set(
      nodes
        .filter((n) =>
          [n.name, n.arabicName, n.note].filter(Boolean).some((s) => s.toLowerCase().includes(q))
        )
        .map((n) => n.id)
    )
    // expand to ancestors
    const byId = new Map(nodes.map((n) => [n.id, n]))
    const expanded = new Set(direct)
    direct.forEach((id) => {
      let cur = byId.get(id)
      while (cur && cur.parent) {
        expanded.add(cur.parent)
        cur = byId.get(cur.parent)
      }
    })
    return expanded
  }, [query])

  const activeDetail = active ? prophetDetails[active] : null
  const activeNode = active ? nodes.find((n) => n.id === active) : null

  useEffect(() => { if (active) markProphetViewed(active) }, [active, markProphetViewed])

  return (
    <div className="page">
      <PageHeader title={t('familyTree')} subtitle={t('familyTreeSub')} icon="GitBranch" />

      <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />

      <p className="muted" style={{ marginTop: 8, fontSize: '0.82rem', lineHeight: 1.5 }} dir={isAr ? 'rtl' : 'ltr'}>
        <Icon name="Info" size={13} style={{ verticalAlign: '-2px' }} /> {t('familyTreeIntro')}
      </p>

      <div className="family-tree" style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 0 }}>
        {generations.map((row, gIdx) => {
          const visibleRow = matchSet
            ? row.filter((n) => matchSet.has(n.id))
            : row
          if (visibleRow.length === 0) return null
          return (
            <div key={gIdx} className="family-tree__gen" style={{ position: 'relative' }}>
              <div
                className="family-tree__gen-row"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  paddingBottom: 14,
                }}
              >
                {visibleRow.map((n, i) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.3 }}
                    className="family-tree__node-wrap"
                    style={{ position: 'relative', minWidth: 130, flex: '1 1 130px', maxWidth: 200 }}
                  >
                    {/* Connector above (except gen 0) */}
                    {gIdx > 0 && (
                      <span
                        aria-hidden
                        style={{
                          position: 'absolute',
                          top: -14,
                          left: '50%',
                          width: 2,
                          height: 14,
                          background: 'var(--border)',
                          transform: 'translateX(-50%)',
                        }}
                      />
                    )}
                    <FamilyNode
                      node={n}
                      isAr={isAr}
                      t={t}
                      onClick={n.isProphet ? () => setActive(n.id) : undefined}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <AnimatePresence>
        {active && (
          <Modal open onClose={() => setActive(null)} title={isAr ? (activeNode?.nameAr || activeNode?.arabicName || activeNode?.name) : activeNode?.name} size="md">
            <ProphetDetail node={activeNode} detail={activeDetail} isAr={isAr} t={t} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function FamilyNode({ node, isAr, t, onClick }) {
  const isProphet = !!node.isProphet
  const accent = 'var(--primary)'
  return (
    <Card
      onClick={onClick}
      className={`family-node ${isProphet ? 'family-node--prophet' : 'family-node--connector'}`}
      style={{
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        textAlign: 'center',
        cursor: onClick ? 'pointer' : 'default',
        ...(isProphet
          ? {
              borderColor: `color-mix(in srgb, ${accent} 40%, var(--border))`,
              boxShadow: `0 0 0 1px color-mix(in srgb, ${accent} 16%, transparent)`,
            }
          : { opacity: 0.85 }),
      }}
    >
      <span
        className="family-node__icon"
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isProphet
            ? 'color-mix(in srgb, var(--primary) 18%, transparent)'
            : 'var(--surface-2)',
          color: isProphet ? 'var(--primary)' : 'var(--text-soft)',
        }}
      >
        <Icon name={isProphet ? 'Sparkles' : 'User'} size={14} />
      </span>
      {isAr ? (
        <>
          <ArabicText size="sm" className="family-node__arabic family-node__name--primary" styleOverride={{ margin: 0, fontWeight: 700, color: 'var(--text)', lineHeight: 1.4 }}>
            {node.nameAr || node.arabicName}
          </ArabicText>
          <div className="muted family-node__name" style={{ fontSize: '0.7rem', lineHeight: 1.3 }}>
            {node.name}
          </div>
        </>
      ) : (
        <>
          <ArabicText size="sm" className="family-node__arabic">
            {node.arabicName || node.nameAr}
          </ArabicText>
          <div
            className="family-node__name"
            style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}
          >
            {node.name}
          </div>
        </>
      )}
      {isProphet && (
        <span
          className="badge family-node__badge"
          style={{
            background: 'color-mix(in srgb, var(--primary) 14%, transparent)',
            color: 'var(--primary)',
            fontSize: '0.65rem',
            padding: '2px 8px',
          }}
        >
          {t('prophet')}
        </span>
      )}
      {(isAr ? node.arabicNote : node.note) && (
        <p
          className="family-node__note muted"
          dir={isAr ? 'rtl' : 'ltr'}
          style={{ margin: 0, fontSize: '0.7rem', lineHeight: 1.35, marginTop: 2, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}
        >
          {isAr ? node.arabicNote : node.note}
        </p>
      )}
    </Card>
  )
}

function ProphetDetail({ node, detail, isAr, t }) {
  if (!node) return null
  return (
    <div className="prophet-detail" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ textAlign: 'center', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
        {isAr ? (
          <>
            <ArabicText size="xl" styleOverride={{ margin: 0 }}>{node.nameAr || node.arabicName}</ArabicText>
            <div className="muted" dir="ltr" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)', marginTop: 4 }}>
              {node.name}
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text)', marginTop: 0 }}>
              {node.name}
            </div>
            <ArabicText size="xl" styleOverride={{ marginTop: 4 }}>{node.arabicName || node.nameAr}</ArabicText>
          </>
        )}
        <span className="badge" style={{ marginTop: 6, background: 'var(--primary-soft)', color: 'var(--primary)' }}>
          <Icon name="Sparkles" size={12} /> {t('prophetOfAllah')}
        </span>
      </div>

      {detail ? (
        <>
          <div className="prophet-detail__facts" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <DetailFact icon="User" label={t('familyTreeFather')} value={(isAr ? (detail.arabicFather || detail.father) : detail.father) || '—'} isAr={isAr} />
            <DetailFact icon="Heart" label={t('familyTreeMother')} value={(isAr ? (detail.arabicMother || detail.mother) : detail.mother) || '—'} isAr={isAr} />
            <DetailFact icon="Users" label={t('familyTreeSpouse')} value={(isAr ? (detail.spouseAr || detail.arabicSpouse || detail.spouse) : detail.spouse) || '—'} isAr={isAr} />
            <DetailFact
              icon="Baby"
              label={t('familyTreeChildren')}
              value={(() => {
                const arr = isAr ? (detail.childrenAr || detail.arabicChildren || detail.children) : detail.children
                return arr && arr.length ? arr.join(', ') : '—'
              })()}
              isAr={isAr}
            />
          </div>

          {Array.isArray(detail.quranReferences) && detail.quranReferences.length > 0 && (
            <div>
              <div className="detail-label" style={{ marginBottom: 6 }}>
                <Icon name="BookOpen" size={14} /> {t('familyTreeQuranRefs')}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {detail.quranReferences.map((r, i) => (
                  <span key={i} className="badge badge-soft" style={{ fontFamily: 'var(--font-arabic)', fontSize: '0.85rem' }}>
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(isAr ? (detail.storyAr || detail.arabicStory || detail.story) : detail.story) && (
            <div>
              <div className="detail-label" style={{ marginBottom: 6 }}>
                <Icon name="BookMarked" size={14} /> {t('familyTreeStory')}
              </div>
              <p dir={isAr ? 'rtl' : 'ltr'} style={{ margin: 0, lineHeight: 1.75, color: 'var(--text)', fontSize: '0.95rem', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                {isAr ? (detail.storyAr || detail.arabicStory || detail.story) : detail.story}
              </p>
            </div>
          )}

          {Array.isArray(isAr ? (detail.lessonsAr || detail.arabicLessons || detail.lessons) : detail.lessons) && (isAr ? (detail.lessonsAr || detail.arabicLessons || detail.lessons) : detail.lessons).length > 0 && (
            <div>
              <div className="detail-label" style={{ marginBottom: 8 }}>
                <Icon name="GraduationCap" size={14} /> {t('familyTreeLessons')}
              </div>
              <ul className="point-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(isAr ? (detail.lessonsAr || detail.arabicLessons || detail.lessons) : detail.lessons).map((l, i) => (
                  <li key={i} dir={isAr ? 'rtl' : 'ltr'} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--text)', ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>
                    <span
                      style={{
                        flexShrink: 0,
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: 'var(--primary-soft)',
                        color: 'var(--primary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: 1,
                      }}
                    >
                      <Icon name="Check" size={12} strokeWidth={3} />
                    </span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon="Info"
          title={t('noDetailedEntry')}
          message={t('noDetailedEntryMsg')}
        />
      )}
    </div>
  )
}

function DetailFact({ icon, label, value, isAr }) {
  return (
    <div
      className="prophet-detail__fact"
      style={{
        padding: 10,
        borderRadius: 'var(--radius-md)',
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <span className="muted" style={{ fontSize: '0.72rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        <Icon name={icon} size={12} /> {label}
      </span>
      <span dir={isAr ? 'rtl' : 'ltr'} style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.4, ...(isAr ? { fontFamily: 'var(--font-arabic)' } : {}) }}>{value}</span>
    </div>
  )
}
