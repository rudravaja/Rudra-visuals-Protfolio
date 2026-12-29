import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/projects'
import { SITE_CONFIG } from './data/siteConfig'
import { useReducedMotionPref } from './hooks/useReducedMotionPref'
import { CustomCursor } from './components/CustomCursor'
import { Preloader } from './components/Preloader'
import { PageTransition } from './components/PageTransition'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { PortfolioSection } from './components/PortfolioSection'
import { ServicesSection } from './components/ServicesSection'
import { BtsSection } from './components/BtsSection'
import { AboutSection } from './components/AboutSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ContactSection } from './components/ContactSection'
import {
  VideoModal,
  projectToModalItem,
  type ModalMediaItem,
} from './components/VideoModal'

gsap.registerPlugin(ScrollTrigger)

const SHOWREEL_MODAL_ITEM: ModalMediaItem = {
  id: 'showreel-2026',
  title: SITE_CONFIG.showreel.title,
  subtitle: SITE_CONFIG.tagline,
  category: 'Official Showreel',
  duration: SITE_CONFIG.showreel.duration,
  aspectRatio: '16:9',
  resolution: '4K DCI',
  fps: '24 FPS',
  videoSrc: SITE_CONFIG.showreel.videoSrc,
  posterSrc: SITE_CONFIG.showreel.posterSrc,
  expectedPath: SITE_CONFIG.showreel.expectedPath,
  accentFrom: '#0c1d40',
  accentVia: '#3d79e0',
  accentTo: '#06070c',
  summary:
    'Signature showreel slot for RUDRA VISUALS featuring highlights across Instagram Reels, brand films, commercials, events, and cinematic visual stories.',
  role: ['Direction', 'Editing', 'Color Grading', 'Sound Design'],
  deliverables: ['16:9 Master Showreel', '9:16 Vertical Cutdown'],
  colorNote: 'Signature midnight charcoal blacks · controlled silver highlights · electric blue accent',
}

export default function App() {
  const reducedMotion = useReducedMotionPref()
  const lenisRef = useRef<Lenis | null>(null)

  const [preloaderDone, setPreloaderDone] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [wipeState, setWipeState] = useState<{ active: boolean; label?: string }>({
    active: false,
  })
  const [modalItem, setModalItem] = useState<ModalMediaItem | null>(null)
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null)
  const [preselectedService, setPreselectedService] = useState<string | undefined>()

  // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  // Pause Lenis scrolling when modal is open
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (modalItem || !preloaderDone) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [modalItem, preloaderDone])

  // Track active section in nav
  useEffect(() => {
    const sectionIds = SITE_CONFIG.navItems.map((i) => i.id)
    const observers: IntersectionObserver[] = []

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (!el) continue
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          }
        },
        { rootMargin: '-40% 0px -45% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    }

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  // Refresh ScrollTrigger once preloader clears so pinned horizontal showcase measures accurately
  useEffect(() => {
    if (!preloaderDone) return
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 350)
    return () => window.clearTimeout(timer)
  }, [preloaderDone])

  // Cinematic black-screen wipe navigation
  const navigateToSection = useCallback(
    (sectionId: string, label?: string) => {
      const target = document.getElementById(sectionId)
      if (!target) return

      if (reducedMotion) {
        target.scrollIntoView({ behavior: 'auto' })
        return
      }

      setWipeState({ active: true, label })

      window.setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { immediate: true, offset: sectionId === 'home' ? 0 : -12 })
        } else {
          target.scrollIntoView({ behavior: 'auto' })
        }
        ScrollTrigger.refresh()
      }, 420)

      window.setTimeout(() => {
        setWipeState({ active: false })
      }, 540)
    },
    [reducedMotion]
  )

  const handleOpenProject = useCallback((project: PortfolioProject) => {
    const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id)
    setActiveProjectIndex(idx >= 0 ? idx : null)
    setModalItem(projectToModalItem(project))
  }, [])

  const handleOpenShowreel = useCallback(() => {
    setActiveProjectIndex(null)
    setModalItem(SHOWREEL_MODAL_ITEM)
  }, [])

  const handleCloseModal = useCallback(() => {
    setModalItem(null)
    setActiveProjectIndex(null)
  }, [])

  const handlePrevProject = useCallback(() => {
    if (activeProjectIndex === null) return
    const nextIdx =
      activeProjectIndex === 0 ? PORTFOLIO_PROJECTS.length - 1 : activeProjectIndex - 1
    setActiveProjectIndex(nextIdx)
    setModalItem(projectToModalItem(PORTFOLIO_PROJECTS[nextIdx]))
  }, [activeProjectIndex])

  const handleNextProject = useCallback(() => {
    if (activeProjectIndex === null) return
    const nextIdx = (activeProjectIndex + 1) % PORTFOLIO_PROJECTS.length
    setActiveProjectIndex(nextIdx)
    setModalItem(projectToModalItem(PORTFOLIO_PROJECTS[nextIdx]))
  }, [activeProjectIndex])

  const handleInquireService = useCallback(
    (service?: string) => {
      if (service) setPreselectedService(service)
      navigateToSection('contact', 'Project Inquiry')
    },
    [navigateToSection]
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#050507] text-[#f4f5f7] overflow-x-clip">
        {/* Subtle Global Film Grain */}
        <div className="film-grain" aria-hidden="true" />

        {/* Desktop Custom Cursor */}
        <CustomCursor />

        {/* Cinematic Brand Preloader */}
        <Preloader onComplete={() => setPreloaderDone(true)} />

        {/* Cinematic Black-Screen Wipe Page Transition */}
        <PageTransition active={wipeState.active} label={wipeState.label} />

        {/* Top-Left Brand Logo & Navigation */}
        <Navbar
          ready={preloaderDone}
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />

        {/* Main 7-Section Editorial Flow */}
        <main>
          <HeroSection
            ready={preloaderDone}
            onWatchShowreel={handleOpenShowreel}
            onExploreWork={() => navigateToSection('work', 'Selected Work')}
          />
          <PortfolioSection onOpenProject={handleOpenProject} />
          <ServicesSection onSelectService={handleInquireService} />
          <BtsSection />
          <AboutSection />
          <TestimonialsSection />
          <ContactSection
            preselectedService={preselectedService}
            onNavigateHome={() => navigateToSection('home', SITE_CONFIG.brandName)}
          />
        </main>

        {/* Fullscreen Video Modal */}
        <VideoModal
          item={modalItem}
          onClose={handleCloseModal}
          onPrev={activeProjectIndex !== null ? handlePrevProject : undefined}
          onNext={activeProjectIndex !== null ? handleNextProject : undefined}
          onInquire={handleInquireService}
        />
      </div>
    </MotionConfig>
  )
}
