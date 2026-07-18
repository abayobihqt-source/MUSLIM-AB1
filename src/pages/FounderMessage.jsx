import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Crown, ShieldCheck } from 'lucide-react'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { loadJSON, saveJSON } from '../services/storage.js'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'

const MSG_KEY = 'founderMessage'

export default function FounderMessage() {
  const { isFounder } = useProfile()
  const { t, lang } = useLang()
  const isAr = lang === 'ar'
  const [message, setMessage] = useState(() => loadJSON(MSG_KEY, ''))
  const [saved, setSaved] = useState(false)

  if (!isFounder) {
    return (
      <div className="page">
        <PageHeader title={isAr ? 'رسالة المؤسس' : 'Founder Message'} icon="ShieldCheck" />
        <Card style={{ textAlign: 'center', padding: 32 }}>
          <ShieldCheck size={32} style={{ margin: '0 auto 12px', color: 'var(--text-soft)' }} />
          <p className="muted">{isAr ? 'هذه الصفحة متاحة فقط لحساب المؤسس.' : 'This page is only available to the Founder account.'}</p>
        </Card>
      </div>
    )
  }

  const save = () => {
    saveJSON(MSG_KEY, message)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="page">
      <PageHeader title={isAr ? 'رسالة المؤسس' : 'Founder Message'} subtitle={isAr ? 'اكتب رسالة تظهر على الصفحة الرئيسية' : 'Write a message shown on the Home page'} icon="Crown" />
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#d4af37', fontWeight: 700, fontSize: '0.88rem' }}>
          <Crown size={16} /> {isAr ? 'وضع المؤسس' : 'Founder Mode'}
        </div>
        <textarea
          className="input"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Write your message here...\n\nExample:\nAssalamu Alaikum.\nVersion 2.0 is coming soon.'}
          style={{ fontFamily: 'inherit', resize: 'vertical', minHeight: 140 }}
        />
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn btn-primary" onClick={save}>
            <Save size={16} /> {saved ? (isAr ? 'تم الحفظ ✓' : 'Saved ✓') : (isAr ? 'حفظ' : 'Save')}
          </button>
          {message && (
            <button className="btn btn-ghost" onClick={() => { setMessage(''); saveJSON(MSG_KEY, ''); }}>
              {isAr ? 'مسح' : 'Clear'}
            </button>
          )}
        </div>
      </Card>
    </div>
  )
}
