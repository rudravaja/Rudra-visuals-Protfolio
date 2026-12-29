import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE_CONFIG } from '../data/siteConfig'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotionPref()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      const timer = window.setTimeout(() => {
        setVisible(false)
        onComplete()
      }, 280)
      return () => window.clearTimeout(timer)
    }

    const duration = 1550
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      // Smooth cinema ease-in-out curve
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2
      setProgress(Math.round(eased * 100))

      if (raw < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 260)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete, reducedMotion])

  const skipPreloader = () => {
    setProgress(100)
    setVisible(false)
    onComplete()
  }

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProgress(100)
        setVisible(false)
        onComplete()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, onComplete])

  // Film leader countdown derived from progress (03 -> 02 -> 01 -> 00)
  const reelCount = progress >= 98 ? '00' : String(Math.max(1, Math.ceil((100 - progress) / 34))).padStart(2, '0')
  const brandChars = Array.from(SITE_CONFIG.brandName)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={`${SITE_CONFIG.brandName} loading screen`}
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#050507] px-6 py-7 sm:px-10 sm:py-9 overflow-hidden"
        >
          {/* Top film slate bar */}
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-white/50">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4d8cff] animate-rec-pulse" />
              REEL 01 // 24 FPS
            </span>
            <button
              type="button"
              onClick={skipPreloader}
              className="uppercase transition-colors hover:text-white focus:text-white"
            >
              Skip [ESC]
            </button>
          </div>

          {/* Subtle aperture rings behind brand logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="h-[320px] w-[320px] sm:h-[460px] sm:w-[460px] rounded-full border border-white/[0.06]"
            >
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#4d8cff]/60" />
            </motion.div>
            <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-[#4d8cff]/20" />
          </div>

          {/* Centerpiece RUDRA VISUALS staggered letter intro */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-[#82b0ff]"
            >
              <span className="h-[1px] w-7 bg-[#4d8cff]/60" />
              <span>LEADER {reelCount}</span>
              <span className="h-[1px] w-7 bg-[#4d8cff]/60" />
            </motion.div>

            <h1 className="font-display text-[clamp(3.2rem,12vw,9.5rem)] font-black uppercase leading-[0.86] tracking-[0.04em] text-white overflow-hidden">
              <span className="inline-flex flex-wrap justify-center">
                {brandChars.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={reducedMotion ? { opacity: 1 } : { y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: reducedMotion ? 0 : 0.08 + idx * 0.032,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${char === ' ' ? 'w-[0.28em]' : ''}`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: reducedMotion ? 0 : 0.52, duration: 0.5 }}
              className="mt-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#cfd6e3]"
            >
              {SITE_CONFIG.identity}
            </motion.p>
          </div>

          {/* Bottom loading meter */}
          <div className="relative z-10 w-full">
            <div className="mb-3 flex items-end justify-between font-mono text-[11px] tracking-[0.18em]">
              <span className="text-white/45 uppercase">Calibrating Showreel</span>
              <span className="text-2xl sm:text-3xl font-display font-bold tracking-[0.06em] text-white tabular-nums">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#4d8cff] via-[#82b0ff] to-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
