import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { BTS_STAGES } from '../data/projects'
import { SITE_CONFIG } from '../data/siteConfig'
import { ClipReveal } from './motion/ClipReveal'
import { SplitTextReveal } from './motion/SplitTextReveal'
import { CinematicPlate } from './CinematicPlate'

export function BtsSection() {
  const [gradeSplit, setGradeSplit] = useState(54)

  return (
    <section
      id="bts"
      className="relative border-t border-white/[0.08] bg-[#050507] py-24 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
              <span className="h-[1px] w-7 bg-[#4d8cff]" />
              <span>04 // Inside The Edit Suite</span>
            </p>
            <SplitTextReveal
              text="BEHIND THE SCENES"
              mode="chars"
              stagger={0.028}
              className="font-display text-[clamp(3.2rem,8vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[0.015em] text-white"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#a1a8b8] leading-relaxed">
            Every frame passes through an intentional pipeline — from camera choreography on set to
            DaVinci Resolve node grading and spatial sound design inside the suite.
          </p>
        </div>

        {/* Interactive Color Grade Comparison Slider (RAW LOG vs FINAL GRADE) */}
        <div className="mb-16 sm:mb-20 overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090a0f]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5 sm:px-7 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2 text-[#82b0ff]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Interactive Color Grade Breakdown // Demo Plate
            </span>
            <span className="text-white/45">Drag slider to compare RAW Log vs. {SITE_CONFIG.brandName} Grade</span>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden select-none">
            {/* Base layer: Flat RAW Log representation */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background:
                  'radial-gradient(ellipse 80% 70% at 45% 45%, #5f6570 0%, #3d424a 45%, #272b30 100%)',
                filter: 'saturate(0.18) contrast(0.75)',
              }}
            >
              <div className="h-36 w-36 sm:h-56 sm:w-56 rounded-full border border-white/20 bg-white/10 blur-xl" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Graded layer clipped by slider */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - gradeSplit}% 0 0)` }}
            >
              <div
                className="relative h-full w-full flex items-center justify-center"
                style={{
                  background: `
                    radial-gradient(ellipse 65% 65% at 45% 45%, rgba(77,140,255,0.68) 0%, rgba(16,38,88,0.5) 42%, #05060a 90%),
                    linear-gradient(125deg, #060912 0%, #0b1630 50%, #050507 100%)
                  `,
                }}
              >
                <div className="h-36 w-36 sm:h-56 sm:w-56 rounded-full bg-[#4d8cff]/35 blur-2xl" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-[0_0_32px_6px_rgba(77,140,255,0.55)]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
              </div>
            </div>

            {/* Center Split Line & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_20px_rgba(77,140,255,0.9)]"
              style={{ left: `${gradeSplit}%` }}
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-[#050507]/85 backdrop-blur-md">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#82b0ff]" />
              </div>
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#050507]/70 border border-white/15 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
              Final Grade · {gradeSplit}%
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/55 border border-white/15 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/75 backdrop-blur-md">
              10-Bit RAW Log
            </span>

            {/* Center subtle title */}
            <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65 bg-black/45 px-3 py-1 rounded-full backdrop-blur-sm">
                Replaceable Before/After Color Still Pair
              </span>
            </div>

            {/* Accessible full-area range control */}
            <input
              type="range"
              min={8}
              max={92}
              value={gradeSplit}
              onChange={(e) => setGradeSplit(Number(e.target.value))}
              aria-label="Compare final color grade with RAW Log footage"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>

        {/* Contact-Sheet Storyboard Plates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BTS_STAGES.map((stage, idx) => (
            <ClipReveal
              key={stage.id}
              direction="up"
              delay={idx * 0.08}
              className="rounded-2xl"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0b0f] transition-colors duration-300 hover:border-[#4d8cff]/45">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <CinematicPlate
                    title={stage.title}
                    meta={stage.meta}
                    duration={`STEP ${stage.step}`}
                    aspectRatio={stage.step}
                    expectedPath={stage.expectedPath}
                    accentFrom={stage.accentFrom}
                    accentVia="#2f569e"
                    accentTo={stage.accentTo}
                    showPlaceholderBadge
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#4d8cff]">
                      Stage {stage.step}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-extrabold uppercase leading-tight tracking-[0.02em] text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#a1a8b8]">
                      {stage.caption}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/[0.07] font-mono text-[9.5px] text-white/35 truncate">
                    {stage.expectedPath}
                  </p>
                </div>
              </article>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
