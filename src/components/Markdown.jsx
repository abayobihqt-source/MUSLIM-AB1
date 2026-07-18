// Muslim — Lightweight Markdown renderer (no dependencies)
import { Fragment } from 'react'

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
function hasArabic(text) { return ARABIC_RE.test(text) }

function renderInline(text, keyBase) {
  if (!text) return null
  const tokens = []
  const regex = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(__[^_]+__)|(\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0, match, i = 0
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) tokens.push(text.slice(lastIndex, match.index))
    const m = match[0]
    if (m.startsWith('`')) tokens.push(<code key={`${keyBase}-c-${i}`} className="md-code">{m.slice(1, -1)}</code>)
    else if (m.startsWith('**')) tokens.push(<strong key={`${keyBase}-b-${i}`}>{m.slice(2, -2)}</strong>)
    else if (m.startsWith('__')) tokens.push(<strong key={`${keyBase}-b2-${i}`}>{m.slice(2, -2)}</strong>)
    else if (m.startsWith('*')) tokens.push(<em key={`${keyBase}-i-${i}`}>{m.slice(1, -1)}</em>)
    else if (m.startsWith('[')) {
      const lm = /\[([^\]]+)\]\(([^)]+)\)/.exec(m)
      if (lm) tokens.push(<a key={`${keyBase}-l-${i}`} href={lm[2]} target="_blank" rel="noopener noreferrer" className="md-link">{lm[1]}</a>)
      else tokens.push(m)
    }
    lastIndex = match.index + m.length
    i++
  }
  if (lastIndex < text.length) tokens.push(text.slice(lastIndex))
  return tokens
}

function splitRow(line) { return line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()) }

function parseBlocks(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i], trimmed = line.trim()
    if (!trimmed) { i++; continue }
    const h = /^(#{1,6})\s+(.*)$/.exec(trimmed)
    if (h) { blocks.push({ type: 'heading', level: h[1].length, text: h[2] }); i++; continue }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) { blocks.push({ type: 'hr' }); i++; continue }
    if (/^>\s?/.test(trimmed)) {
      const q = []; while (i < lines.length && /^>\s?/.test(lines[i].trim())) { q.push(lines[i].trim().replace(/^>\s?/, '')); i++ }
      blocks.push({ type: 'quote', text: q.join('\n') }); continue
    }
    if (/^```/.test(trimmed)) {
      const c = []; i++; while (i < lines.length && !/^```/.test(lines[i].trim())) { c.push(lines[i]); i++ }
      i++; blocks.push({ type: 'code', text: c.join('\n') }); continue
    }
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const header = splitRow(lines[i]); const rows = []; i += 2
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(splitRow(lines[i])); i++ }
      blocks.push({ type: 'table', header, rows }); continue
    }
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = []; while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        const raw = lines[i].trim().replace(/^[-*+]\s+/, '')
        const task = /^\[([ xX])\]\s+(.*)$/.exec(raw)
        items.push(task ? { checked: task[1].toLowerCase() === 'x', text: task[2], task: true } : { text: raw })
        i++
      }
      blocks.push({ type: 'ul', items }); continue
    }
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = []; while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) { items.push({ text: lines[i].trim().replace(/^\d+[.)]\s+/, '') }); i++ }
      blocks.push({ type: 'ol', items }); continue
    }
    const p = []
    while (i < lines.length && lines[i].trim() && !/^(#{1,6})\s/.test(lines[i].trim()) && !/^[-*+]\s+/.test(lines[i].trim()) && !/^\d+[.)]\s+/.test(lines[i].trim()) && !/^>\s?/.test(lines[i].trim()) && !/^```/.test(lines[i].trim()) && !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim()) && !(lines[i].trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes('-'))) { p.push(lines[i]); i++ }
    blocks.push({ type: 'p', text: p.join(' ') })
  }
  return blocks
}

function TextBlock({ text, keyBase, rtl }) {
  return <span dir={rtl ? 'rtl' : 'ltr'} style={rtl ? { fontFamily: 'var(--font-arabic)' } : undefined}>{renderInline(text, keyBase)}</span>
}

export default function Markdown({ children }) {
  if (!children) return null
  const md = typeof children === 'string' ? children : String(children)
  const blocks = parseBlocks(md)
  return (
    <div className="md-body">
      {blocks.map((block, idx) => {
        const key = `md-${idx}`
        switch (block.type) {
          case 'heading': {
            const rtl = hasArabic(block.text); const Tag = `h${Math.min(block.level + 1, 6)}`
            return <Tag key={key} className={`md-h md-h${block.level}`}><span dir={rtl ? 'rtl' : 'ltr'} style={rtl ? { fontFamily: 'var(--font-arabic)' } : undefined}>{renderInline(block.text, key)}</span></Tag>
          }
          case 'p': { const rtl = hasArabic(block.text); return <p key={key} className="md-p"><TextBlock text={block.text} keyBase={key} rtl={rtl} /></p> }
          case 'ul': return <ul key={key} className="md-ul">{block.items.map((it, j) => <li key={`${key}-${j}`} className={it.task ? 'md-task' : ''}>{it.task ? (<><span className={`md-checkbox ${it.checked ? 'checked' : ''}`} /><span style={it.checked ? { textDecoration: 'line-through', opacity: 0.6 } : undefined}><TextBlock text={it.text} keyBase={`${key}-${j}`} rtl={hasArabic(it.text)} /></span></>) : <TextBlock text={it.text} keyBase={`${key}-${j}`} rtl={hasArabic(it.text)} />}</li>)}</ul>
          case 'ol': return <ol key={key} className="md-ol">{block.items.map((it, j) => <li key={`${key}-${j}`}><TextBlock text={it.text} keyBase={`${key}-${j}`} rtl={hasArabic(it.text)} /></li>)}</ol>
          case 'quote': return <blockquote key={key} className="md-quote" dir={hasArabic(block.text) ? 'rtl' : 'ltr'}>{renderInline(block.text, key)}</blockquote>
          case 'code': return <pre key={key} className="md-pre"><code>{block.text}</code></pre>
          case 'hr': return <hr key={key} className="md-hr" />
          case 'table': return <div key={key} className="md-table-wrap"><table className="md-table"><thead><tr>{block.header.map((c, j) => <th key={j}>{renderInline(c, `${key}-th-${j}`)}</th>)}</tr></thead><tbody>{block.rows.map((r, ri) => <tr key={ri}>{r.map((c, j) => <td key={j}>{renderInline(c, `${key}-td-${ri}-${j}`)}</td>)}</tr>)}</tbody></table></div>
          default: return null
        }
      })}
    </div>
  )
}
