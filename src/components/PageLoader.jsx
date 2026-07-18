// Muslim — shared page loader (used as Suspense fallback for lazy routes)
import { motion } from 'framer-motion'

export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading">
      <motion.div
        className="page-loader-spinner"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}
