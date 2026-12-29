import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Film,
  Pause,
  Play,
  Sliders,
  X,
} from 'lucide-react'
import type { PortfolioProject } from '../data/projects'
import { SITE_CONFIG } from '../data/siteConfig'

export interface ModalMediaItem {
  id: string
  title: string
  subtitle: string
  category: string
  duration: string
  aspectRatio: string
  resolution: string
  fps: string
  videoSrc: string
  posterSrc: string
  expectedPath: string
  accentFrom: string
  accentVia: string
  accentTo: string
  summary: string
  role: string[]
  deliverables: string[]
  colorNote: string
}

interface VideoModalProps {
  item: ModalMediaItem | null
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
  onInquire: (category?: string) => void
}

export function projectToModalItem(project: PortfolioProject): ModalMediaItem {
  return {
    id: project.id,
    title: project.title,
    subtitle: project.subtitle,
    category: project.category,
    duration: project.duration,
    aspectRatio: project.aspectRatio,
    resolution: project.resolution,
    fps: project.fps,
    videoSrc: project.videoSrc,
    posterSrc: project.posterSrc,
    expectedPath: project.expectedPath,
    accentFrom: project.accentFrom,
    accentVia: project.accentVia,
    accentTo: project.accentTo,
    summary: project.summary,
    role: project.role,
    deliverables: project.deliverables,
    colorNote: project.colorNote,
  }
}

export function VideoModal({ item, onClose, onPrev, onNext, onInquire }: VideoModalProps) {
  const [playing, setPlaying] = useState(true)
  const [scrubber, setScrubber] = useState(14)

  // Reset playback state when switching items
  useEffect(() => {
    setPlaying(true)
    setScrubber(14)
  }, [item?.id])

  // Simulated scrubber for replaceable media preview
  useEffect(() => {
    if (!item || item.videoSrc || !playing) return
    const id = window.setInterval(() => {
      setScrubber((prev) => (prev >= 100 ? 0 : prev + 0.6))
    }, 100)
    return () => window.clearInterval(id)
  }, [item, playing])

  // Keyboard shortcuts
  useEffect(() => {
    if (!item) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && onNext) onNext()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 backdrop-blur-xl p-3 sm:p-6 lg:p-10 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[1160px] overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090a0f] shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
          >
            {/* Top Cinema Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#4d8cff]">{SITE_CONFIG.brandName}</span>
                <span className="text-white/25">//</span>
                <span className="text-white/70">{item.category}</span>
                <span className="hidden sm:inline text-white/40">· {item.resolution}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#4d8cff] hover:text-[#82b0ff]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Stage */}
            <div className="relative aspect-video w-full bg-[#050507] overflow-hidden">
              {item.videoSrc ? (
                <video
                  src={item.videoSrc}
                  poster={item.posterSrc || undefined}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain bg-black"
                />
              ) : (
                <>
                  {/* Atmospheric Preview Placeholder */}
                  <div
                    className="h-full w-full transition-all duration-1000"
                    style={{
                      background: `
                        radial-gradient(ellipse 75% 65% at ${30 + scrubber * 0.4}% 42%, ${item.accentVia}77 0%, transparent 60%),
                        radial-gradient(ellipse 65% 60% at 75% 75%, rgba(207,214,227,0.14) 0%, transparent 55%),
                        linear-gradient(135deg, ${item.accentFrom} 0%, #06070b 65%, ${item.accentTo} 100%)
                      `,
                    }}
                  />

                  {/* Moving anamorphic highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#82b0ff]/10 to-transparent blur-2xl"
                    style={{ left: `${scrubber - 15}%` }}
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      aria-label={playing ? 'Pause preview' : 'Play preview'}
                      className="mb-5 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#4d8cff] hover:bg-[#4d8cff]/25"
                    >
                      {playing ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                      )}
                    </button>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#cfd6e3] backdrop-blur-md">
                      <Film className="h-3.5 w-3.5 text-[#4d8cff]" />
                      Replaceable Video Slot — No Fake Stock Media
                    </span>
                    <p className="mt-3 font-mono text-[11px] text-[#82b0ff]/90">
                      Drop your master export at <span className="text-white">{item.expectedPath}</span>
                    </p>
                  </div>

                  {/* Interactive Timeline Bar */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 pb-4 pt-10 sm:px-7">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 hover:text-[#82b0ff]"
                      >
                        {playing ? 'PAUSE' : 'PLAY'}
                      </button>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={0.5}
                        value={scrubber}
                        onChange={(e) => setScrubber(Number(e.target.value))}
                        aria-label="Preview timeline scrubber"
                        className="h-1 flex-1 cursor-pointer accent-[#4d8cff]"
                      />
                      <span className="font-mono text-[10px] tracking-[0.14em] text-white/60 tabular-nums">
                        {item.duration} · {item.fps}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Project Details & Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-5 sm:p-7">
              <div className="lg:col-span-2 space-y-3">
                <h2 className="font-display text-3xl sm:text-5xl font-black uppercase leading-[0.92] tracking-[0.02em] text-white">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#a1a8b8]">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {item.role.map((r) => (
                    <span
                      key={r}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-white/75"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5">
                <div className="space-y-3">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45 mb-1.5">
                      Deliverables
                    </p>
                    <ul className="space-y-1 text-xs text-[#cfd6e3]">
                      {item.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#4d8cff]" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/[0.08] pt-3">
                    <p className="mb-1 flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45">
                      <Sliders className="h-3 w-3 text-[#4d8cff]" />
                      Color Pipeline
                    </p>
                    <p className="text-xs text-[#a1a8b8]">{item.colorNote}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onInquire(item.category)
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-colors hover:bg-[#4d8cff] hover:text-white"
                >
                  Book Similar Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Branded Prev / Next Navigation Footer */}
            {(onPrev || onNext) && (
              <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3.5 sm:px-7 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-[#82b0ff]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous Reel
                </button>
                <span className="hidden sm:inline text-white/30">
                  {SITE_CONFIG.brandName} · {item.aspectRatio}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 text-white/65 transition-colors hover:text-[#82b0ff]"
                >
                  Next Reel
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
