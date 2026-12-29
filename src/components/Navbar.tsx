import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { MagneticButton } from './motion/MagneticButton'

interface NavbarProps {
  ready: boolean
  activeSection: string
  onNavigate: (sectionId: string, label?: string) => void
}

export function Navbar({ ready, activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const handleLink = (id: string, label: string) => {
    setMenuOpen(false)
    onNavigate(id, label)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#050507]/82 backdrop-blur-xl py-3.5'
            : 'border-b border-transparent bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Primary top-left RUDRA VISUALS Logo */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleLink('home', SITE_CONFIG.brandName)
            }}
            initial={{ opacity: 0, y: -14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="group flex items-center gap-3 focus:outline-none"
            data-cursor="magnetic"
            aria-label={`${SITE_CONFIG.brandName} — Go to homepage`}
          >
            {/* Compact geometric aperture mark */}
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] transition-colors duration-300 group-hover:border-[#4d8cff]">
              <span className="h-2 w-2 rounded-full bg-[#4d8cff] transition-transform duration-300 group-hover:scale-125" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.45rem] sm:text-[1.65rem] font-black uppercase tracking-[0.08em] text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden sm:block font-mono text-[8.5px] uppercase tracking-[0.26em] text-white/45 group-hover:text-[#82b0ff] transition-colors">
                Film &amp; Motion
              </span>
            </span>
          </motion.a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {SITE_CONFIG.navItems.slice(1, 6).map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLink(item.id, item.label)
                  }}
                  data-cursor="magnetic"
                  className={`link-underline font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-[#4d8cff] align-middle" />
                  )}
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <MagneticButton className="hidden sm:inline-flex">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleLink('contact', 'Start a Project')
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-[#4d8cff] hover:bg-[#4d8cff] hover:text-[#050507]"
              >
                Book Project
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              data-cursor="magnetic"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors hover:border-[#4d8cff] hover:text-[#82b0ff]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label={`${SITE_CONFIG.brandName} navigation menu`}
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#06070a]/98 backdrop-blur-2xl px-6 py-7 sm:px-12 sm:py-9 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-black uppercase tracking-[0.08em] text-white">
                {SITE_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#4d8cff] hover:text-[#82b0ff]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto py-8 flex flex-col gap-1 sm:gap-2">
              {SITE_CONFIG.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLink(item.id, item.label)
                  }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + idx * 0.045,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between border-b border-white/[0.08] py-3 sm:py-3.5 transition-colors hover:border-[#4d8cff]/50"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-[#4d8cff]">{item.index}</span>
                    <span className="font-display text-[clamp(2.2rem,7vw,5rem)] font-extrabold uppercase leading-[0.9] tracking-[0.02em] text-white/90 transition-all duration-300 group-hover:translate-x-3 group-hover:text-white">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-white/30 transition-all duration-300 group-hover:text-[#4d8cff] group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50">
              <span>{SITE_CONFIG.identity}</span>
              <div className="flex flex-wrap gap-5">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#82b0ff] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#82b0ff] transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-[#82b0ff] transition-colors"
                >
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
