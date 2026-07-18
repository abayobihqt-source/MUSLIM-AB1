import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { useLang } from '../context/LanguageContext.jsx'
import { loadJSON } from '../services/storage.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function WhatsNew() {
  const { lang } = useLang()
  const isAr = lang === 'ar'
  const entries = loadJSON('changelog', [])

  return (
    <div className="page">
      <PageHeader title={isAr ? 'ما الجديد' : "What's New"} subtitle={isAr ? 'آخر التحديثات والميزات' : 'Latest updates and features'} icon="Sparkles" />
      {entries.length === 0 ? (
        <EmptyState icon="Sparkles" title={isAr ? 'لا توجد تحديثات بعد' : 'No updates yet'} message={isAr ? 'ترقبوا التحديثات القادمة.' : 'Stay tuned for upcoming updates.'} />
      ) : (
        <div className="list-stack">
          {entries.map((entry, i) => (
            <motion.div key={entry.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.3) }}>
              <Card>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)' }}>v{entry.version}</span>
                  {entry.date && <span className="muted" style={{ fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> {entry.date}</span>}
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {entry.changes.filter(Boolean).map((change, ci) => (
                    <li key={ci} style={{ padding: '4px 0', fontSize: '0.9rem', color: 'var(--text)', display: 'flex', gap: 8 }}>
                      <span style={{ color: 'var(--primary)', fontWeight: 700 }}>•</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
