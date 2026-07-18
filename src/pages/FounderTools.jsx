import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Crown, ShieldCheck, Palette, Bell, RefreshCw, Settings2, Wrench } from 'lucide-react'
import { useProfile } from '../context/ProfileContext.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Card from '../components/Card.jsx'

export default function FounderTools() {
  const navigate = useNavigate()
  const { isFounder } = useProfile()
  const { lang } = useLang()
  const isAr = lang === 'ar'

  if (!isFounder) {
    return (
      <div className="page">
        <PageHeader title={isAr ? 'أدوات المؤسس' : 'Founder Tools'} icon="ShieldCheck" />
        <Card style={{ textAlign: 'center', padding: 32 }}>
          <ShieldCheck size={32} style={{ margin: '0 auto 12px', color: 'var(--text-soft)' }} />
          <p className="muted">{isAr ? 'هذه الصفحة متاحة فقط لحساب المؤسس.' : 'This page is only available to the Founder account.'}</p>
        </Card>
      </div>
    )
  }

  const tools = [
    { icon: Palette, title: isAr ? 'مدير السمات' : 'Theme Manager', desc: isAr ? 'إدارة وتنشيط السمات' : 'Manage and activate themes', action: () => navigate('/settings') },
    { icon: Bell, title: isAr ? 'مرسل الإشعارات' : 'Notification Sender', desc: isAr ? 'إرسال إشعارات تجريبية' : 'Send test notifications', action: () => navigate('/notifications') },
    { icon: RefreshCw, title: isAr ? 'تحديث الواجهة' : 'Widget Refresh', desc: isAr ? 'تحديث بيانات الواجهة' : 'Refresh widget data', action: () => { window.location.reload() } },
    { icon: Settings2, title: isAr ? 'لوحة المطور' : 'Developer Panel', desc: isAr ? 'أدوات التطوير' : 'Development tools', action: () => navigate('/notifications') },
  ]

  return (
    <div className="page">
      <PageHeader title={isAr ? '🛠️ أدوات المؤسس' : '🛠️ Founder Tools'} subtitle={isAr ? 'أدوات حصرية للمؤسس' : 'Exclusive tools for the Founder'} icon="Wrench" />
      <Card style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: '#d4af37', fontWeight: 700, fontSize: '0.88rem' }}>
        <Crown size={16} /> {isAr ? 'وضع المؤسس مفعّل' : 'Founder Mode Enabled'}
      </Card>
      <div className="grid-cards">
        {tools.map((tool, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card onClick={tool.action} style={{ cursor: 'pointer', textAlign: 'center', padding: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--primary-soft)', color: 'var(--primary)', display: 'grid', placeItems: 'center', margin: '0 auto 10px' }}>
                <tool.icon size={24} />
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 4 }}>{tool.title}</h3>
              <p className="muted" style={{ fontSize: '0.8rem' }}>{tool.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
