import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { ArrowUpRight, Film } from 'lucide-react'
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/projects'
import { SITE_CONFIG } from '../data/siteConfig'
import { useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { CinematicPlate } from './CinematicPlate'
import { ClipReveal } from './motion/ClipReveal'
import { SplitTextReveal } from './motion/SplitTextReveal'
import { TiltCard } from './motion/TiltCard'

gsap.registerPlugin(ScrollTrigger)

interface PortfolioSectionProps {
  onOpenProject: (project: PortfolioProject) => void
}

function HorizontalCard({
  project,
  onSelect,
}: {
  project: PortfolioProject
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const isVertical = project.aspectRatio === '9:16'

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="project"
      className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a0b0f] text-left transition-colors duration-500 hover:border-[#4d8cff]/55 focus:outline-none ${
        isVertical
          ? 'w-[76vw] sm:w-[320px] lg:w-[350px] h-[440px] sm:h-[490px]'
          : 'w-[86vw] sm:w-[540px] lg:w-[620px] h-[360px] sm:h-[420px] lg:h-[490px]'
      }`}
    >
      <CinematicPlate
        title={project.title}
        meta={`${project.category.toUpperCase()} · ${project.resolution}`}
        duration={project.duration}
        aspectRatio={project.aspectRatio}
        videoSrc={project.videoSrc}
        posterSrc={project.posterSrc}
        expectedPath={project.expectedPath}
        accentFrom={project.accentFrom}
        accentVia={project.accentVia}
        accentTo={project.accentTo}
        hovered={hovered}
        showPlayHint
      />

      {/* Branded signature corner stamp */}
      <div className="pointer-events-none absolute right-4 bottom-4 sm:right-6 sm:bottom-6 z-10 hidden sm:flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
        <span>{SITE_CONFIG.brandName}</span>
      </div>

      {/* Animated overlay details */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="text-[#82b0ff]">{project.index}</span>
          <span className="h-[1px] w-4 bg-white/25" />
          <span className="text-white/70">{project.category}</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-[0.02em] text-white transition-transform duration-500 group-hover:translate-x-1">
          {project.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#a1a8b8] max-w-md">{project.subtitle}</p>
      </div>
    </button>
  )
}

function PortfolioGridCard({
  project,
  index,
  onSelect,
}: {
  project: PortfolioProject
  index: number
  onSelect: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <ClipReveal
      direction="up"
      delay={(index % 2) * 0.08}
      className="rounded-2xl"
    >
      <TiltCard className="h-full rounded-2xl">
        <button
          type="button"
          onClick={onSelect}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-cursor="project"
          className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a0b0f] text-left transition-colors duration-500 hover:border-[#4d8cff]/55"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <CinematicPlate
              title={project.title}
              meta={`${project.resolution} · ${project.fps}`}
              duration={project.duration}
              aspectRatio={project.aspectRatio}
              videoSrc={project.videoSrc}
              posterSrc={project.posterSrc}
              expectedPath={project.expectedPath}
              accentFrom={project.accentFrom}
              accentVia={project.accentVia}
              accentTo={project.accentTo}
              hovered={hovered}
              showPlayHint
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="inline-flex items-center gap-2 text-[#82b0ff]">
                  <span>{project.index}</span>
                  <span className="h-[1px] w-4 bg-[#4d8cff]/50" />
                  <span>{project.category}</span>
                </span>
                <span className="text-white/45">{project.aspectRatio} · {project.duration}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-[2.2rem] font-extrabold uppercase leading-[0.95] tracking-[0.02em] text-white group-hover:text-[#cfd6e3] transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-[#a1a8b8] leading-relaxed">{project.subtitle}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <div className="flex flex-wrap gap-2">
                {project.role.slice(0, 2).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors group-hover:text-[#4d8cff]">
                Open
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </button>
      </TiltCard>
    </ClipReveal>
  )
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All')
  const pinSectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotionPref()

  const featuredProjects = useMemo(
    () => PORTFOLIO_PROJECTS.filter((p) => p.featured),
    []
  )

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  // Desktop-only pinned horizontal scroll showcase using GSAP ScrollTrigger
  useEffect(() => {
    const pinWrapper = pinSectionRef.current
    const track = trackRef.current
    if (!pinWrapper || !track || reducedMotion) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96)

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapper,
          start: 'top top+=72',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    })

    return () => mm.revert()
  }, [reducedMotion])

  return (
    <section
      id="work"
      className="relative bg-[#050507] pt-20 pb-24 sm:pt-28 sm:pb-32 overflow-x-clip"
    >
      {/* Subtle branded marquee ribbon dividing Hero & Portfolio */}
      <div className="mb-16 sm:mb-24 overflow-hidden border-y border-white/[0.08] bg-[#08090d] py-4 select-none">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-white/35">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span className={idx % 2 === 0 ? 'text-white/70' : 'text-[#4d8cff]/75'}>
                {SITE_CONFIG.brandName}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span>Reels · Brand Films · Commercials · Events · Cinema</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4d8cff]/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
              <span className="h-[1px] w-7 bg-[#4d8cff]" />
              <span>02 // {SITE_CONFIG.brandName} Archive</span>
            </p>
            <SplitTextReveal
              text="SELECTED WORK"
              mode="chars"
              stagger={0.03}
              className="font-display text-[clamp(3.2rem,8vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[0.015em] text-white"
            />
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-sm sm:text-base text-[#a1a8b8] leading-relaxed">
              Every project below is framed as a clearly labeled replaceable media slot. Drop real
              footage paths into <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-[#82b0ff]">src/data/projects.ts</code> to go live instantly.
            </p>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              <Film className="h-3 w-3 text-[#4d8cff]" />
              Hover cards for preview · Click to open fullscreen player
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Showcase Rail */}
      <div ref={pinSectionRef} className="mb-20 sm:mb-28 overflow-hidden">
        <div className="mx-auto mb-5 flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          <span>Featured Reel Strip // Horizontal Showcase</span>
          <span className="hidden lg:inline text-[#82b0ff]">Scroll down to glide →</span>
          <span className="lg:hidden text-[#82b0ff]">Swipe →</span>
        </div>

        <div
          ref={trackRef}
          className="flex items-end gap-5 sm:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none px-5 sm:px-8 lg:px-12 pb-3 no-scrollbar"
        >
          {featuredProjects.map((project) => (
            <HorizontalCard
              key={project.id}
              project={project}
              onSelect={() => onOpenProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Full Filterable Portfolio Grid */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-b border-white/[0.08] pb-6">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter portfolio by category">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  data-cursor="magnetic"
                  className={`relative rounded-full px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#050507]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioCategoryPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
            {SITE_CONFIG.brandName} · {String(filteredProjects.length).padStart(2, '0')} Slots
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <PortfolioGridCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={() => onOpenProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
