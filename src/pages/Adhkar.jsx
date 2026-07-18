import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { getDailyItem } from '../utils/helpers.js'
import { loadJSON, saveJSON } from '../services/storage.js'
import { adhkar as defaultAdhkar, adhkarCategories as defaultCats } from '../data/adhkar.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Tabs from '../components/Tabs.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import ArabicText from '../components/ArabicText.jsx'
import RepetitionCounter from '../components/RepetitionCounter.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function AdhkarPage() {
  const { isFavorite, getFavorites, markRead } = useApp()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [custom, setCustom] = useState(() => loadJSON('customAdhkar', []))
  const [customCats, setCustomCats] = useState(() => loadJSON('customAdhkarCats', []))
  const [activeCat, setActiveCat] = useState('all')
  const [query, setQuery] = useState('')
  const [counts, setCounts] = useState({}) // id -> current count
  const [editing, setEditing] = useState(null) // item being edited or {} for new
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { saveJSON('customAdhkar', custom) }, [custom])
  useEffect(() => { saveJSON('customAdhkarCats', customCats) }, [customCats])

  // Merge defaults + custom
  const allAdhkar = useMemo(() => [...custom, ...defaultAdhkar], [custom])
  const allCats = useMemo(
    () => [...defaultCats, ...customCats.map((c) => ({ id: c, name: c, icon: 'Tag', color: '#6b7280' }))],
    [customCats]
  )

  const tabs = [
    { id: 'all', label: t('all'), icon: 'LayoutGrid' },
    { id: 'favorites', label: t('favorites'), icon: 'Heart' },
    { id: 'mine', label: t('mine'), icon: 'Plus' },
    ...allCats.map((c) => ({ id: c.id, label: c.name, icon: c.icon }))
  ]

  const adhkarOfTheDay = useMemo(() => getDailyItem(defaultAdhkar), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const favSet = new Set(getFavorites('adhkar'))
    let list = allAdhkar
    if (activeCat === 'favorites') list = list.filter((a) => favSet.has(a.id))
    else if (activeCat === 'mine') list = list.filter((a) => a.custom)
    else if (activeCat !== 'all') list = list.filter((a) => a.category === activeCat)
    if (q) {
      list = list.filter((a) =>
        [a.arabic, a.transliteration, a.translation, a.reference].filter(Boolean).some((s) => s.toLowerCase().includes(q))
      )
    }
    return list
  }, [allAdhkar, activeCat, query, getFavorites])

  const onIncrement = (id, total) => {
    setCounts((p) => {
      const next = { ...p, [id]: (p[id] || 0) + 1 }
      if (next[id] >= total) markRead('adhkar', id)
      return next
    })
  }
  const onReset = (id) => setCounts((p) => ({ ...p, [id]: 0 }))

  const openAdd = () => { setEditing(null); setShowForm(true) }
  const openEdit = (item) => { setEditing(item); setShowForm(true) }

  const saveItem = (data) => {
    if (editing && editing.custom) {
      setCustom((list) => list.map((it) => (it.id === editing.id ? { ...it, ...data } : it)))
    } else {
      const id = 'c' + Date.now()
      setCustom((list) => [{ ...data, id, custom: true }, ...list])
    }
    if (data.category && !allCats.find((c) => c.id === data.category)) {
      setCustomCats((list) => [...list, data.category])
    }
    setShowForm(false)
    setEditing(null)
  }

  const deleteItem = (id) => {
    setCustom((list) => list.filter((it) => it.id !== id))
  }

  return (
    <div className="page">
      <PageHeader title={t('adhkar')} subtitle={t('adhkarSub')} icon="BookOpen"
        action={<button className="btn btn-primary btn-sm" onClick={openAdd}><Icon name="Plus" size={16} /> {t('add')}</button>} />

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />
      <div style={{ marginTop: 12 }}>
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />
      </div>

      {/* Adhkar of the Day */}
      {activeCat === 'all' && !query && (
        <Card className="highlight-card" style={{ marginTop: 16 }}>
          <div className="highlight-tag"><Icon name="Sun" size={14} /> {t('adhkarOfTheDay')}</div>
          <AdhkarItem
            item={adhkarOfTheDay}
            count={counts[adhkarOfTheDay.id] || 0}
            onIncrement={(t) => onIncrement(adhkarOfTheDay.id, t)}
            onReset={() => onReset(adhkarOfTheDay.id)}
            isFav={isFavorite('adhkar', adhkarOfTheDay.id)}
            isAr={isAr}
            t={t}
          />
        </Card>
      )}

      <div className="section-divider"><span>{filtered.length} {t('adhkar')}</span></div>

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')}
          action={<button className="btn btn-primary btn-sm" onClick={openAdd}><Icon name="Plus" size={15} /> {t('addAdhkar')}</button>} />
      ) : (
        <div className="list-stack">
          {filtered.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
              <Card>
                <AdhkarItem
                  item={a}
                  count={counts[a.id] || 0}
                  onIncrement={(t) => onIncrement(a.id, t)}
                  onReset={() => onReset(a.id)}
                  isFav={isFavorite('adhkar', a.id)}
                  isCustom={!!a.custom}
                  onEdit={() => openEdit(a)}
                  onDelete={() => deleteItem(a.id)}
                  isAr={isAr}
                  t={t}
                />
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <Modal open onClose={() => setShowForm(false)} title={editing ? t('editAdhkar') : t('addAdhkar')} size="lg">
            <AdhkarForm initial={editing} categories={allCats} onSubmit={saveItem} onCancel={() => setShowForm(false)} t={t} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function AdhkarItem({ item, count, onIncrement, onReset, isFav, isCustom, onEdit, onDelete, isAr, t }) {
  return (
    <div className="adhkar-body">
      <div className="adhkar-top">
        <span className="badge badge-cat" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{item.category}</span>
        <div className="adhkar-actions">
          {isCustom && (
            <>
              <button className="icon-btn" onClick={onEdit} title={t('edit')}><Icon name="Pencil" size={15} /></button>
              <button className="icon-btn danger" onClick={onDelete} title={t('delete')}><Icon name="Trash2" size={15} /></button>
            </>
          )}
          <FavoriteButton type="adhkar" id={item.id} />
          <ShareButton text={`${item.arabic}\n\n${item.transliteration}\n${item.translation}\n\n${item.reference}`} />
        </div>
      </div>

      <ArabicText size="lg">{item.arabic}</ArabicText>
      {item.transliteration && <p className="translit" dir={isAr ? 'rtl' : 'ltr'}>{item.transliteration}</p>}
      <p className="translation" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{item.translation}</p>
      <div className="adhkar-ref muted" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="BookMarked" size={13} /> {isAr ? (item.referenceAr || item.reference) : item.reference}</div>
      {(isAr ? (item.benefitsAr || item.benefits) : item.benefits) && <div className="adhkar-benefits" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="Sparkles" size={13} /> {isAr ? (item.benefitsAr || item.benefits) : item.benefits}</div>}

      <RepetitionCounter count={count} total={item.count || 1} onIncrement={() => onIncrement(item.count || 1)} onReset={onReset} />
    </div>
  )
}

function AdhkarForm({ initial, categories, onSubmit, onCancel, t }) {
  const [form, setForm] = useState(() => ({
    category: initial?.category || '',
    newCategory: '',
    arabic: initial?.arabic || '',
    transliteration: initial?.transliteration || '',
    translation: initial?.translation || '',
    reference: initial?.reference || '',
    benefits: initial?.benefits || '',
    count: initial?.count || 1
  }))
  const [useNewCat, setUseNewCat] = useState(false)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.arabic.trim() && !form.translation.trim()) return
    const category = useNewCat ? form.newCategory.trim() : form.category
    if (!category) return
    onSubmit({ ...form, category, count: Math.max(1, parseInt(form.count, 10) || 1) })
  }

  return (
    <form className="admin-form" onSubmit={submit}>
      <div className="form-row">
        <label>{t('category')}</label>
        {!useNewCat ? (
          <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
            <option value="">{t('selectCategory')}</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        ) : (
          <input className="input" placeholder={t('newCategoryName')} value={form.newCategory} onChange={(e) => set('newCategory', e.target.value)} />
        )}
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setUseNewCat((v) => !v)}>
          {useNewCat ? t('pickExisting') : t('addNewCategory')}
        </button>
      </div>
      <div className="form-row">
        <label>{t('arabic')}</label>
        <textarea className="input arabic-input" dir="rtl" rows={2} value={form.arabic} onChange={(e) => set('arabic', e.target.value)} placeholder="بِسْمِ اللَّهِ..." />
      </div>
      <div className="form-row">
        <label>{t('transliteration')}</label>
        <input className="input" value={form.transliteration} onChange={(e) => set('transliteration', e.target.value)} placeholder={t('translitPlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('translationField')}</label>
        <textarea className="input" rows={2} value={form.translation} onChange={(e) => set('translation', e.target.value)} placeholder={t('translationPlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('referenceField')}</label>
        <input className="input" value={form.reference} onChange={(e) => set('reference', e.target.value)} placeholder={t('referencePlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('benefits')}</label>
        <input className="input" value={form.benefits} onChange={(e) => set('benefits', e.target.value)} placeholder={t('benefitsPlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('repetitionCount')}</label>
        <input className="input" type="number" min="1" value={form.count} onChange={(e) => set('count', e.target.value)} />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>{t('cancel')}</button>
        <button type="submit" className="btn btn-primary">{initial ? t('saveChanges') : t('addAdhkar')}</button>
      </div>
    </form>
  )
}
