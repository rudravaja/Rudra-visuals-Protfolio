import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, Film, Play } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { useIsFinePointer, useReducedMotionPref } from '../hooks/useReducedMotionPref'
import { MagneticButton } from './motion/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  ready: boolean
  onWatchShowreel: () => void
  onExploreWork: () => void
}

export function HeroSection({ ready, onWatchShowreel, onExploreWork }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotionPref()
  const isFine = useIsFinePointer()
  const [liveTimecode, setLiveTimecode] = useState('00:00:00:00')

  // Live subtle timecode ticking
  useEffect(() => {
    if (reducedMotion) return
    let frames = 0
    const id = window.setInterval(() => {
      frames = (frames + 2) % (24 * 60 * 60)
      const totalSec = Math.floor(frames / 24)
      const f = frames % 24
      const s = totalSec % 60
      const m = Math.floor(totalSec / 60) % 60
      setLiveTimecode(
        `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`
      )
    }, 84)
    return () => window.clearInterval(id)
  }, [reducedMotion])

  // Lightweight atmospheric Canvas2D backdrop (volumetric light beams + dust particles)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || SITE_CONFIG.showreel.videoSrc) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const particles = Array.from({ length: width < 768 ? 28 : 54 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.35,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.14 - 0.05,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    let raf = 0
    let t = 0

    const draw = () => {
      t += 0.006
      ctx.clearRect(0, 0, width, height)

      // Deep cinematic charcoal backdrop
      ctx.fillStyle = '#050507'
      ctx.fillRect(0, 0, width, height)

      // Volumetric electric-blue & silver light orbs
      const g1x = width * (0.28 + Math.sin(t * 0.7) * 0.08)
      const g1y = height * (0.36 + Math.cos(t * 0.5) * 0.08)
      const grad1 = ctx.createRadialGradient(g1x, g1y, 0, g1x, g1y, Math.max(width, height) * 0.55)
      grad1.addColorStop(0, 'rgba(38, 92, 200, 0.28)')
      grad1.addColorStop(0.45, 'rgba(18, 35, 76, 0.14)')
      grad1.addColorStop(1, 'rgba(5, 5, 7, 0)')
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, width, height)

      const g2x = width * (0.76 + Math.cos(t * 0.6) * 0.06)
      const g2y = height * (0.64 + Math.sin(t * 0.45) * 0.07)
      const grad2 = ctx.createRadialGradient(g2x, g2y, 0, g2x, g2y, Math.max(width, height) * 0.48)
      grad2.addColorStop(0, 'rgba(186, 202, 232, 0.14)')
      grad2.addColorStop(0.5, 'rgba(36, 48, 72, 0.08)')
      grad2.addColorStop(1, 'rgba(5, 5, 7, 0)')
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, width, height)

      // Anamorphic sweeping light bar
      const barY = height * (0.5 + Math.sin(t * 0.4) * 0.1)
      ctx.save()
      ctx.translate(width / 2, barY)
      ctx.rotate(-0.08)
      const barGrad = ctx.createLinearGradient(-width * 0.6, 0, width * 0.6, 0)
      barGrad.addColorStop(0, 'rgba(77,140,255,0)')
      barGrad.addColorStop(0.42, 'rgba(77,140,255,0.13)')
      barGrad.addColorStop(0.5, 'rgba(218,230,255,0.22)')
      barGrad.addColorStop(0.58, 'rgba(77,140,255,0.13)')
      barGrad.addColorStop(1, 'rgba(77,140,255,0)')
      ctx.fillStyle = barGrad
      ctx.fillRect(-width * 0.65, -26, width * 1.3, 52)
      ctx.restore()

      // Floating subtle cinema dust specks
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(210, 224, 250, ${p.alpha})`
        ctx.fill()
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(draw)
      }
    }

    draw()

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      if (reducedMotion) draw()
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [reducedMotion])

  // GSAP entrance choreography + Scroll parallax
  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const ctx = gsap.context(() => {
      // Parallax depth on scroll
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: 14,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  // Staggered hero typography reveal once preloader completes
  useEffect(() => {
    const section = sectionRef.current
    if (!section || !ready || reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo(
        '.hero-meta-item',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: 'transform,opacity' }
      )
        .fromTo(
          '.hero-brand-char',
          { yPercent: 112, opacity: 0, rotateX: -24 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.03,
            clearProps: 'transform,opacity',
          },
          '-=0.42'
        )
        .fromTo(
          '.hero-tagline-word',
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.06,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .fromTo(
          '.hero-cta-item',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, clearProps: 'transform,opacity' },
          '-=0.45'
        )
    }, section)

    return () => ctx.revert()
  }, [ready, reducedMotion])

  // Mouse-following spotlight effect (desktop fine pointer)
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFine || reducedMotion || !spotlightRef.current || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}px ${y}px, rgba(77,140,255,0.16), rgba(207,214,227,0.04) 36%, transparent 65%)`
  }

  const brandChars = Array.from(SITE_CONFIG.brandName)
  const taglineWords = SITE_CONFIG.tagline.split(' ')

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050507] pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Fullscreen Parallax Showreel Background */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0 will-change-transform">
        {SITE_CONFIG.showreel.videoSrc ? (
          <video
            src={SITE_CONFIG.showreel.videoSrc}
            poster={SITE_CONFIG.showreel.posterSrc || undefined}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-55"
          />
        ) : (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        )}

        {/* Subtle cinema grid + dark vignette */}
        <div className="cinema-grid-bg absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/75 via-transparent to-[#050507]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#050507_92%)]" />
      </div>

      {/* Mouse-following Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
      />

      {/* Top Viewfinder HUD Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
        <span className="hero-meta-item flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4d8cff] animate-rec-pulse" />
          <span>{SITE_CONFIG.availability}</span>
        </span>
        <span className="hero-meta-item hidden md:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 backdrop-blur-md">
          <Film className="h-3 w-3 text-[#4d8cff]" />
          <span>Showreel Placeholder · {SITE_CONFIG.showreel.resolution}</span>
        </span>
        <span className="hero-meta-item tabular-nums text-white/60">TC {liveTimecode}</span>
      </div>

      {/* Main Editorial Centerpiece */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 sm:px-8 lg:px-12 my-auto py-8 sm:py-10 will-change-transform"
      >
        {/* Identity Line */}
        <p className="hero-meta-item mb-4 sm:mb-5 flex flex-wrap items-center gap-3 font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.26em] text-[#82b0ff]">
          <span className="h-[1px] w-8 bg-[#4d8cff]" />
          <span>{SITE_CONFIG.identity}</span>
        </p>

        {/* Main Headline: RUDRA VISUALS */}
        <h1
          aria-label={SITE_CONFIG.brandName}
          style={{ perspective: 1000 }}
          className="font-display text-[clamp(3.8rem,15.5vw,13.5rem)] font-black uppercase leading-[0.84] tracking-[0.015em] text-white"
        >
          <span className="inline-flex flex-wrap">
            {brandChars.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className={`inline-block overflow-hidden pb-[0.04em] ${char === ' ' ? 'w-[0.22em]' : ''}`}
              >
                <span
                  className={`hero-brand-char inline-block will-change-transform ${
                    idx >= 6 ? 'text-[#cfd6e3]' : 'text-white'
                  }`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {/* Supporting Headline: I TURN MOMENTS INTO MOTION. */}
        <div className="mt-5 sm:mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between w-full gap-7">
          <div>
            <h2
              aria-label={SITE_CONFIG.tagline}
              className="font-display text-[clamp(1.9rem,5.2vw,4.2rem)] font-bold uppercase leading-[0.95] tracking-[0.03em] text-white/95"
            >
              {taglineWords.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  aria-hidden="true"
                  className="inline-block overflow-hidden mr-[0.22em] pb-[0.04em]"
                >
                  <span
                    className={`hero-tagline-word inline-block will-change-transform ${
                      word === 'MOTION.' ? 'text-[#4d8cff] font-editorial italic font-semibold normal-case tracking-tight text-[1.08em]' : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>
            <p className="hero-cta-item mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#a1a8b8]">
              Crafting high-retention Instagram Reels, atmospheric brand films, commercials, and
              cinematic storytelling engineered to command attention from the very first frame.
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="hero-cta-item flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <MagneticButton cursorType="play">
              <button
                type="button"
                onClick={onWatchShowreel}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-all duration-300 hover:bg-[#4d8cff] hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#050507] text-white transition-colors group-hover:bg-white group-hover:text-[#050507]">
                  <Play className="h-3 w-3 translate-x-[0.5px] fill-current" />
                </span>
                Watch Showreel
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#4d8cff] hover:bg-[#4d8cff]/15"
              >
                Selected Work
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Specs */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-5 sm:px-8 lg:px-12 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
        <div className="hidden sm:flex items-center gap-6">
          <span>24 / 60 FPS</span>
          <span className="h-3 w-[1px] bg-white/15" />
          <span>9:16 · 16:9 · 2.39:1</span>
          <span className="h-3 w-[1px] bg-white/15" />
          <span>DaVinci · Premiere · AE</span>
        </div>

        <button
          type="button"
          onClick={onExploreWork}
          className="group ml-auto flex items-center gap-3 text-white/70 transition-colors hover:text-white"
          data-cursor="magnetic"
        >
          <span>Scroll to explore</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-[#4d8cff] group-hover:text-[#4d8cff]">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  )
}
