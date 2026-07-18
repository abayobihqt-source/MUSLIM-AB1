import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Save, Crown, ShieldCheck, ArrowUp, ArrowDown } from 'lucide-react'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { loadJSON, saveJSON } from '../services/storage.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'

const KEY = 'changelog'

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }

export default function ChangelogEditor() {
  const { isFounder } = useProfile()
  const { lang } = useLang()
  const isAr = lang === 'ar'
  const [entries, setEntries] = useState(() => loadJSON(KEY, []))
  const [saved, setSaved] = useState(false)

  if (!isFounder) {
    return (
      <div className="page">
        <PageHeader title={isAr ? 'سجل التغييرات' : 'Changelog'} icon="ShieldCheck" />
        <Card style={{ textAlign: 'center', padding: 32 }}>
          <ShieldCheck size={32} style={{ margin: '0 auto 12px', color: 'var(--text-soft)' }} />
          <p className="muted">{isAr ? 'هذه الصفحة متاحة فقط لحساب المؤسس.' : 'This page is only available to the Founder account.'}</p>
        </Card>
      </div>
    )
  }

  const persist = (next) => { setEntries(next); saveJSON(KEY, next); setSaved(true); setTimeout(() => setSaved(false), 2000) }

  const addEntry = () => {
    persist([{ id: uid(), version: '1.0', date: new Date().toISOString().slice(0, 10), changes: [''] }, ...entries])
  }
  const updateEntry = (id, field, value) => {
    persist(entries.map((e) => e.id === id ? { ...e, [field]: value } : e))
  }
  const updateChange = (id, idx, value) => {
    persist(entries.map((e) => e.id === id ? { ...e, changes: e.changes.map((c, i) => i === idx ? value : c) } : e))
  }
  const addChange = (id) => {
    persist(entries.map((e) => e.id === id ? { ...e, changes: [...e.changes, ''] } : e))
  }
  const removeChange = (id, idx) => {
    persist(entries.map((e) => e.id === id ? { ...e, changes: e.changes.filter((_, i) => i !== idx) } : e))
  }
  const removeEntry = (id) => {
    persist(entries.filter((e) => e.id !== id))
  }
  const move = (idx, dir) => {
    const next = [...entries]
    const target = idx + dir
    if (target < 0 || target >= next.length) return
    ;[next[idx], next[target]] = [next[target], next[idx]]
    persist(next)
  }

  return (
    <div className="page">
      <PageHeader title={isAr ? 'سجل التغييرات' : 'Changelog Editor'} subtitle={isAr ? 'حرّر سجل التغييرات' : 'Edit the changelog'} icon="Crown" />
      <Card style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#d4af37', fontWeight: 700, fontSize: '0.88rem' }}>
          <Crown size={16} /> {isAr ? 'وضع المؤسس' : 'Founder Mode'}
        </div>
        <button className="btn btn-primary btn-sm" onClick={addEntry}><Plus size={14} /> {isAr ? 'إصدار جديد' : 'New Version'}</button>
      </Card>

      <AnimatePresence>
        {entries.map((entry, idx) => (
          <motion.div key={entry.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}>
            <Card style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                <input className="input" style={{ flex: 1, fontWeight: 700 }} value={entry.version} onChange={(e) => updateEntry(entry.id, 'version', e.target.value)} placeholder="Version 1.4" />
                <input className="input" style={{ flex: 1 }} type="date" value={entry.date} onChange={(e) => updateEntry(entry.id, 'date', e.target.value)} />
                <button className="icon-btn" onClick={() => move(idx, -1)} disabled={idx === 0}><ArrowUp size={14} /></button>
                <button className="icon-btn" onClick={() => move(idx, 1)} disabled={idx === entries.length - 1}><ArrowDown size={14} /></button>
                <button className="icon-btn danger" onClick={() => removeEntry(entry.id)}><Trash2 size={14} /></button>
              </div>
              {entry.changes.map((change, ci) => (
                <div key={ci} style={{ display: 'flex', gap: 6, marginBottom: 4, alignItems: 'center' }}>
                  <span style={{ color: 'var(--primary)' }}>•</span>
                  <input className="input" style={{ flex: 1 }} value={change} onChange={(e) => updateChange(entry.id, ci, e.target.value)} placeholder="Added Islamic Quiz" />
                  <button className="icon-btn danger" onClick={() => removeChange(entry.id, ci)}><Trash2 size={12} /></button>
                </div>
              ))}
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 6 }} onClick={() => addChange(entry.id)}><Plus size={12} /> {isAr ? 'إضافة عنصر' : 'Add item'}</button>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      {entries.length === 0 && (
        <Card style={{ textAlign: 'center', padding: 24 }}>
          <p className="muted">{isAr ? 'لا توجد إصدارات بعد. اضغط "إصدار جديد" للبدء.' : 'No versions yet. Click "New Version" to start.'}</p>
        </Card>
      )}

      {saved && <p style={{ textAlign: 'center', color: 'var(--primary)', fontWeight: 600, marginTop: 8 }}>{isAr ? 'تم الحفظ ✓' : 'Saved ✓'}</p>}
    </div>
  )
}
