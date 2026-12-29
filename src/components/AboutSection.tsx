import { Camera, Clapperboard } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { ClipReveal } from './motion/ClipReveal'
import { SplitTextReveal } from './motion/SplitTextReveal'

export function AboutSection() {
  const { about } = SITE_CONFIG

  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-[#07080c] py-24 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait Placeholder Frame */}
          <div className="lg:col-span-5">
            <ClipReveal direction="up" parallax className="rounded-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0d14]">
                {about.portraitSrc ? (
                  <img
                    src={about.portraitSrc}
                    alt={`${SITE_CONFIG.brandName} portrait`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 65% at 50% 35%, rgba(77,140,255,0.25) 0%, rgba(15,20,32,0.5) 55%, #06070b 100%)',
                    }}
                  >
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md">
                      <Camera className="h-7 w-7 text-[#82b0ff]" />
                    </div>
                    <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#cfd6e3]">
                      Replaceable Portrait Slot
                    </span>
                    <p className="mt-3 font-mono text-[10.5px] text-white/45">
                      {about.portraitExpectedPath}
                    </p>
                  </div>
                )}

                {/* Viewfinder Frame Overlay */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-4">
                  <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/30" />
                  <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-white/30" />
                  <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/30" />
                  <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/30" />
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent p-5 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-white">{SITE_CONFIG.brandName}</span>
                  <span className="text-[#82b0ff]">Director &amp; Editor</span>
                </div>
              </div>
            </ClipReveal>
          </div>

          {/* Editorial Bio & Pipeline */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
                <span className="h-[1px] w-7 bg-[#4d8cff]" />
                <span>05 // About {SITE_CONFIG.brandName}</span>
              </p>

              <SplitTextReveal
                text={about.headline}
                mode="words"
                stagger={0.055}
                className="font-display text-[clamp(3.2rem,7.2vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[0.015em] text-white"
              />

              <div className="mt-7 space-y-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#cfd6e3]/90">
                <p>{about.bioPrimary}</p>
                <p className="text-[#a1a8b8] text-sm sm:text-base">{about.bioSecondary}</p>
              </div>
            </div>

            {/* Workflow Specs Grid */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/[0.1] py-7">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.03em] text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#cfd6e3]">{stat.label}</p>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40 mt-0.5">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Editing & Grading Suite */}
            <div className="mt-9">
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                <Clapperboard className="h-3.5 w-3.5 text-[#4d8cff]" />
                <span>Post-Production Pipeline</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {about.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-[#4d8cff]/40"
                  >
                    <span className="text-sm font-medium text-white">{tool.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45 text-right">
                      {tool.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
