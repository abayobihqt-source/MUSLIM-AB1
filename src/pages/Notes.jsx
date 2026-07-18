import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function NotesPage() {
  const { notes, addNote, updateNote, deleteNote, toggleNoteFavorite } = useApp()
  const { t, lang } = useLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [favOnly, setFavOnly] = useState(false)
  const [editing, setEditing] = useState(null) // note or 'new'
  const [showForm, setShowForm] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = notes || []
    if (favOnly) list = list.filter((n) => n.favorite)
    if (q) list = list.filter((n) => [n.title, n.content].filter(Boolean).some((s) => s.toLowerCase().includes(q)))
    return list
  }, [notes, query, favOnly])

  const openNew = () => { setEditing(null); setShowForm(true) }
  const openEdit = (note) => { setEditing(note); setShowForm(true) }

  const save = (data) => {
    if (editing && editing.id) updateNote(editing.id, data)
    else addNote(data.title, data.content)
    setShowForm(false)
    setEditing(null)
  }

  return (
    <div className="page">
      <PageHeader title={t('notes')} subtitle={t('notesSub')} icon="StickyNote"
        action={<button className="btn btn-primary btn-sm" onClick={openNew}><Icon name="Plus" size={16} /> {t('newNote')}</button>} />

      <div className="notes-controls">
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />
        <button className={`btn btn-ghost btn-sm ${favOnly ? 'active' : ''}`} onClick={() => setFavOnly((v) => !v)}>
          <Icon name="Heart" size={16} /> {favOnly ? t('favorite') : t('all')}
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="StickyNote" title={t('noNotesTitle')} message={t('noNotesMsg')}
          action={<button className="btn btn-primary btn-sm" onClick={openNew}><Icon name="Plus" size={15} /> {t('addNote')}</button>} />
      ) : (
        <div className="notes-grid">
          {filtered.map((n, i) => (
            <motion.div key={n.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
              <Card className="note-card">
                <div className="note-head">
                  {n.title ? <h3 className="note-title" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{n.title}</h3> : <h3 className="note-title muted">{t('untitled')}</h3>}
                  <button className={`icon-btn ${n.favorite ? 'fav' : ''}`} onClick={() => toggleNoteFavorite(n.id)}>
                    <Icon name="Heart" size={16} />
                  </button>
                </div>
                <p className="note-content" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{n.content || <span className="muted">{t('emptyNote')}</span>}</p>
                <div className="note-foot">
                  <span className="muted">{new Date(n.updatedAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}</span>
                  <div className="note-actions">
                    <button className="icon-btn" onClick={() => openEdit(n)}><Icon name="Pencil" size={15} /></button>
                    <button className="icon-btn danger" onClick={() => deleteNote(n.id)}><Icon name="Trash2" size={15} /></button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <Modal open onClose={() => setShowForm(false)} title={editing ? t('editNote') : t('newNote')} size="md">
            <NoteForm initial={editing} onSubmit={save} onCancel={() => setShowForm(false)} t={t} isAr={isAr} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function NoteForm({ initial, onSubmit, onCancel, t, isAr }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [content, setContent] = useState(initial?.content || '')
  const submit = (e) => {
    e.preventDefault()
    onSubmit({ title: title.trim(), content })
  }
  return (
    <form className="admin-form" onSubmit={submit} dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>
      <div className="form-row">
        <label>{t('noteTitleLabel')}</label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('noteTitlePlaceholder')} autoFocus />
      </div>
      <div className="form-row">
        <label>{t('noteContentLabel')}</label>
        <textarea className="input" rows={6} value={content} onChange={(e) => setContent(e.target.value)} placeholder={t('newNotePlaceholder')} />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>{t('cancel')}</button>
        <button type="submit" className="btn btn-primary">{initial ? t('saveBtn') : t('addNote')}</button>
      </div>
    </form>
  )
}
