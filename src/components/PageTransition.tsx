import { AnimatePresence, motion } from 'framer-motion'
import { SITE_CONFIG } from '../data/siteConfig'

interface PageTransitionProps {
  active: boolean
  label?: string
}

export function PageTransition({ active, label }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0, transformOrigin: 'bottom' }}
          animate={{ scaleY: 1, transformOrigin: 'bottom' }}
          exit={{ scaleY: 0, transformOrigin: 'top' }}
          transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[180] flex flex-col items-center justify-center bg-[#040406] pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#4d8cff] uppercase">
              {SITE_CONFIG.brandName}
            </span>
            {label && (
              <span className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[0.06em] text-white">
                {label}
              </span>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
