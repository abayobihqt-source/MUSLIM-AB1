import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/DataContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { getDailyItem } from '../utils/helpers.js'
import { loadJSON, saveJSON } from '../services/storage.js'
import { dua as defaultDua, duaCategories as defaultDuaCats } from '../data/dua.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Tabs from '../components/Tabs.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import ShareButton from '../components/ShareButton.jsx'
import ArabicText from '../components/ArabicText.jsx'
import Modal from '../components/Modal.jsx'
import Icon from '../components/Icon.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function DuaPage() {
  const { isFavorite, getFavorites, markRead } = useApp()
  const { lang, t } = useLang()
  const isAr = lang === 'ar'
  const [custom, setCustom] = useState(() => loadJSON('customDua', []))
  const [customCats, setCustomCats] = useState(() => loadJSON('customDuaCats', []))
  const [activeCat, setActiveCat] = useState('all')
  const [query, setQuery] = useState('')
  const [viewed, setViewed] = useState({}) // id -> bool (mark read on view)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { saveJSON('customDua', custom) }, [custom])
  useEffect(() => { saveJSON('customDuaCats', customCats) }, [customCats])

  const allDua = useMemo(() => [...custom, ...defaultDua], [custom])
  const allCats = useMemo(
    () => [...defaultDuaCats, ...customCats.map((c) => ({ id: c, name: c, icon: 'Tag' }))],
    [customCats]
  )

  const tabs = [
    { id: 'all', label: t('all'), icon: 'LayoutGrid' },
    { id: 'favorites', label: t('favorites'), icon: 'Heart' },
    { id: 'mine', label: t('mine'), icon: 'Plus' },
    ...allCats.map((c) => ({ id: c.id, label: c.name, icon: c.icon }))
  ]

  const duaOfTheDay = useMemo(() => getDailyItem(defaultDua), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const favSet = new Set(getFavorites('dua'))
    let list = allDua
    if (activeCat === 'favorites') list = list.filter((d) => favSet.has(d.id))
    else if (activeCat === 'mine') list = list.filter((d) => d.custom)
    else if (activeCat !== 'all') list = list.filter((d) => d.category === activeCat)
    if (q) {
      list = list.filter((d) =>
        [d.arabic, d.transliteration, d.translation, d.reference].filter(Boolean).some((s) => s.toLowerCase().includes(q))
      )
    }
    return list
  }, [allDua, activeCat, query, getFavorites])

  const onView = (id) => {
    if (!viewed[id]) {
      setViewed((p) => ({ ...p, [id]: true }))
      markRead('dua', id)
    }
  }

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

  const deleteItem = (id) => setCustom((list) => list.filter((it) => it.id !== id))

  return (
    <div className="page">
      <PageHeader title={t('duaPage')} subtitle={t('duaSub')} icon="HandHeart"
        action={<button className="btn btn-primary btn-sm" onClick={openAdd}><Icon name="Plus" size={16} /> {t('add')}</button>} />

      <Tabs tabs={tabs} active={activeCat} onChange={setActiveCat} />
      <div style={{ marginTop: 12 }}>
        <SearchBar value={query} onChange={setQuery} placeholder={t('searchPlaceholder')} />
      </div>

      {activeCat === 'all' && !query && (
        <Card className="highlight-card" style={{ marginTop: 16 }} onClick={() => onView(duaOfTheDay.id)}>
          <div className="highlight-tag"><Icon name="Sun" size={14} /> {t('duaOfTheDay')}</div>
          <DuaItem item={duaOfTheDay} isFav={isFavorite('dua', duaOfTheDay.id)} isAr={isAr} t={t} />
        </Card>
      )}

      <div className="section-divider"><span>{filtered.length} {t('duaPage')}</span></div>

      {filtered.length === 0 ? (
        <EmptyState icon="SearchX" title={t('noResults')} message={t('noResultsMsg')}
          action={<button className="btn btn-primary btn-sm" onClick={openAdd}><Icon name="Plus" size={15} /> {t('addDua')}</button>} />
      ) : (
        <div className="list-stack">
          {filtered.map((d, i) => (
            <motion.div key={d.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}
              onViewportEnter={() => onView(d.id)} viewport={{ once: true, margin: '-50px' }}>
              <Card>
                <DuaItem
                  item={d}
                  isFav={isFavorite('dua', d.id)}
                  isCustom={!!d.custom}
                  onEdit={() => openEdit(d)}
                  onDelete={() => deleteItem(d.id)}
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
          <Modal open onClose={() => setShowForm(false)} title={editing ? t('editDua') : t('addDua')} size="lg">
            <DuaForm initial={editing} categories={allCats} onSubmit={saveItem} onCancel={() => setShowForm(false)} t={t} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function DuaItem({ item, isFav, isCustom, onEdit, onDelete, isAr, t }) {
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
          <FavoriteButton type="dua" id={item.id} />
          <ShareButton text={`${item.arabic}\n\n${item.transliteration}\n${item.translation}\n\n${item.reference}`} />
        </div>
      </div>
      <ArabicText size="lg">{item.arabic}</ArabicText>
      {item.transliteration && <p className="translit">{item.transliteration}</p>}
      <p className="translation" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}>{item.translation}</p>
      <div className="adhkar-ref muted" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="BookMarked" size={13} /> {item.reference}</div>
      {item.benefits && <div className="adhkar-benefits" dir={isAr ? 'rtl' : 'ltr'} style={isAr ? { fontFamily: 'var(--font-arabic)' } : undefined}><Icon name="Sparkles" size={13} /> {item.benefits}</div>}
    </div>
  )
}

function DuaForm({ initial, categories, onSubmit, onCancel, t }) {
  const [form, setForm] = useState(() => ({
    category: initial?.category || '',
    newCategory: '',
    arabic: initial?.arabic || '',
    transliteration: initial?.transliteration || '',
    translation: initial?.translation || '',
    reference: initial?.reference || '',
    benefits: initial?.benefits || ''
  }))
  const [useNewCat, setUseNewCat] = useState(false)
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const submit = (e) => {
    e.preventDefault()
    if (!form.arabic.trim() && !form.translation.trim()) return
    const category = useNewCat ? form.newCategory.trim() : form.category
    if (!category) return
    onSubmit({ ...form, category })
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
        <textarea className="input arabic-input" dir="rtl" rows={2} value={form.arabic} onChange={(e) => set('arabic', e.target.value)} placeholder="رَبَّنَا..." />
      </div>
      <div className="form-row">
        <label>{t('transliteration')}</label>
        <input className="input" value={form.transliteration} onChange={(e) => set('transliteration', e.target.value)} placeholder={t('duaTranslitPlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('translationField')}</label>
        <textarea className="input" rows={2} value={form.translation} onChange={(e) => set('translation', e.target.value)} placeholder={t('duaTranslationPlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('referenceField')}</label>
        <input className="input" value={form.reference} onChange={(e) => set('reference', e.target.value)} placeholder={t('duaReferencePlaceholder')} />
      </div>
      <div className="form-row">
        <label>{t('benefits')}</label>
        <input className="input" value={form.benefits} onChange={(e) => set('benefits', e.target.value)} placeholder={t('duaBenefitsPlaceholder')} />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>{t('cancel')}</button>
        <button type="submit" className="btn btn-primary">{initial ? t('saveChanges') : t('addDua')}</button>
      </div>
    </form>
  )
}
