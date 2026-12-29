import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/projects'
import { SITE_CONFIG } from '../data/siteConfig'
import { SplitTextReveal } from './motion/SplitTextReveal'
import { MagneticButton } from './motion/MagneticButton'

export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const current = TESTIMONIALS[index]

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <section
      id="testimonials"
      className="relative border-t border-white/[0.08] bg-[#050507] py-24 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
              <span className="h-[1px] w-7 bg-[#4d8cff]" />
              <span>06 // Client Voices</span>
            </p>
            <SplitTextReveal
              text="TESTIMONIALS"
              mode="chars"
              stagger={0.03}
              className="font-display text-[clamp(3rem,7vw,5.8rem)] font-black uppercase leading-[0.88] tracking-[0.02em] text-white"
            />
          </div>

          <div className="flex items-center gap-3">
            <MagneticButton>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#4d8cff] hover:bg-[#4d8cff] hover:text-[#050507]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#4d8cff] hover:bg-[#4d8cff] hover:text-[#050507]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a0b0f] p-7 sm:p-12 lg:p-16">
          <div className="flex items-center justify-between mb-8 font-mono text-[10px] uppercase tracking-[0.22em]">
            <span className="inline-flex items-center gap-2 text-[#4d8cff]">
              <Quote className="h-4 w-4" />
              {current.index} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-white/55">
              Replaceable Testimonial Slot
            </span>
          </div>

          <div className="min-h-[210px] sm:min-h-[190px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <p className="font-editorial italic text-2xl sm:text-4xl lg:text-[2.65rem] leading-[1.22] text-white/95 max-w-4xl">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <footer className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <div>
                    <p className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                      {current.author}
                    </p>
                    <p className="text-xs sm:text-sm text-[#a1a8b8]">{current.role}</p>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#82b0ff]">
                    {SITE_CONFIG.brandName} · {current.projectType}
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Progress Dots */}
          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === index ? 'w-12 bg-[#4d8cff]' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
