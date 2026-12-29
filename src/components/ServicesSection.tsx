import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { SERVICES } from '../data/projects'
import { SITE_CONFIG } from '../data/siteConfig'
import { SplitTextReveal } from './motion/SplitTextReveal'
import { CinematicPlate } from './CinematicPlate'

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id)
  const activeService = SERVICES.find((s) => s.id === openId) || SERVICES[0]

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.08] bg-[#07080c] py-24 sm:py-32 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 sm:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
              <span className="h-[1px] w-7 bg-[#4d8cff]" />
              <span>03 // Capabilities</span>
            </p>
            <SplitTextReveal
              text="SERVICES & CRAFT"
              mode="words"
              stagger={0.07}
              className="font-display text-[clamp(3.2rem,8vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[0.015em] text-white"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#a1a8b8] leading-relaxed">
            Precision editing, kinetic rhythm, and cinema-grade color tailored for creators,
            launches, and ambitious brands working with {SITE_CONFIG.brandName}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Accordion Service Index */}
          <div className="lg:col-span-7 divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {SERVICES.map((service) => {
              const isOpen = openId === service.id
              return (
                <div key={service.id} className="group">
                  <button
                    type="button"
                    onClick={() => setOpenId(service.id)}
                    aria-expanded={isOpen}
                    data-cursor="magnetic"
                    className="flex w-full items-center justify-between gap-4 py-6 sm:py-7 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span
                        className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                          isOpen ? 'text-[#4d8cff]' : 'text-white/40 group-hover:text-white/70'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[0.94] tracking-[0.02em] transition-colors ${
                            isOpen ? 'text-white' : 'text-white/65 group-hover:text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                          {service.shortLabel} · {service.aspectNote}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'border-[#4d8cff] bg-[#4d8cff] text-[#050507]'
                          : 'border-white/15 text-white/60 group-hover:border-white/40 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-9 sm:pl-14 pr-2 space-y-5">
                          <p className="text-sm sm:text-base leading-relaxed text-[#a1a8b8] max-w-xl">
                            {service.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-2.5 text-xs sm:text-sm text-[#cfd6e3]"
                              >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4d8cff]" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50">
                              Typical turnaround: <span className="text-white">{service.turnaround}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectService(service.title)}
                              className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#82b0ff] transition-colors hover:text-white"
                            >
                              Request This Service
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Sticky Editorial Preview Monitor */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0a0b0f]"
              >
                <div className="aspect-[4/3] w-full">
                  <CinematicPlate
                    title={activeService.title}
                    meta={`${SITE_CONFIG.brandName} // ${activeService.aspectNote}`}
                    duration={activeService.turnaround}
                    aspectRatio={activeService.index}
                    accentFrom={activeService.accentFrom}
                    accentVia="#3b6bc7"
                    accentTo={activeService.accentTo}
                    hovered
                    showPlaceholderBadge={false}
                  />
                </div>
                <div className="p-6 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-2">
                    <span>{activeService.shortLabel}</span>
                    <span className="text-[#4d8cff]">{activeService.turnaround}</span>
                  </div>
                  <p className="font-display text-3xl font-extrabold uppercase tracking-[0.02em] text-white">
                    {activeService.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
