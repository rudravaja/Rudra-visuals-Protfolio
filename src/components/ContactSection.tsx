import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import { SITE_CONFIG } from '../data/siteConfig'
import { SplitTextReveal } from './motion/SplitTextReveal'
import { MagneticButton } from './motion/MagneticButton'

interface ContactSectionProps {
  preselectedService?: string
  onNavigateHome: () => void
}

const SERVICE_OPTIONS = [
  'Instagram Reels & Social Content',
  'Cinematic Brand Films',
  'Commercial & Product Videos',
  'Event Aftermovies & Videography',
  'Monthly Content Retainer',
]

export function ContactSection({ preselectedService, onNavigateHome }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(SERVICE_OPTIONS[0])
  const [timeline, setTimeline] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    if (!preselectedService) return
    const match = SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedService.toLowerCase().split(' ')[0])
    )
    if (match) setService(match)
  }, [preselectedService])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback ignored quietly
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !details.trim()) {
      setError('Please complete your name, email, and project brief.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[${SITE_CONFIG.brandName}] Inquiry: ${service}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\nTimeline: ${timeline || 'Flexible'}\n\nProject Brief:\n${details}`
    )
    return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`
  }

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hi ${SITE_CONFIG.brandName}, I'm ${name || 'interested in a project'}. Service: ${service}. Timeline: ${timeline || 'Flexible'}. Brief: ${details || 'Would love to discuss details.'}`
    )
    return `${SITE_CONFIG.contact.whatsappUrl}?text=${text}`
  }

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.08] bg-[#07080c] pt-24 pb-10 sm:pt-32 sm:pb-12 overflow-x-clip"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[360px] w-[760px] rounded-full bg-[#4d8cff]/[0.09] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 sm:mb-20">
          <p className="mb-3 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#82b0ff]">
            <span className="h-[1px] w-7 bg-[#4d8cff]" />
            <span>07 // Project Inquiry</span>
          </p>
          <SplitTextReveal
            text="LET'S TURN YOUR VISION INTO MOTION."
            mode="words"
            stagger={0.055}
            className="font-display text-[clamp(3rem,8.5vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[0.015em] text-white max-w-5xl"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-20 sm:pb-24">
          {/* Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <p className="text-sm sm:text-base leading-relaxed text-[#a1a8b8] max-w-md">
              Share your footage status, deadline, and creative reference. {SITE_CONFIG.brandName}{' '}
              typically responds within {SITE_CONFIG.contact.responseTime.toLowerCase()}.
            </p>

            <div className="space-y-3">
              {/* Instagram */}
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.1] bg-[#0b0d13] p-5 transition-all duration-300 hover:border-[#4d8cff]/60"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#82b0ff] transition-colors group-hover:bg-[#4d8cff] group-hover:text-[#050507]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                      Instagram
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      {SITE_CONFIG.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4d8cff]" />
              </a>

              {/* WhatsApp */}
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="magnetic"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.1] bg-[#0b0d13] p-5 transition-all duration-300 hover:border-[#4d8cff]/60"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#82b0ff] transition-colors group-hover:bg-[#4d8cff] group-hover:text-[#050507]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                      WhatsApp Direct
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4d8cff]" />
              </a>

              {/* Email + Copy */}
              <div className="flex items-center justify-between rounded-2xl border border-white/[0.1] bg-[#0b0d13] p-5">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-4 min-w-0"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#82b0ff]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                      Email
                    </p>
                    <p className="truncate text-sm sm:text-base font-medium text-white hover:text-[#82b0ff] transition-colors">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#4d8cff] hover:text-white"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-[#4d8cff]" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
              Update placeholder contact handles in src/data/siteConfig.ts
            </p>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0a0b10] p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-start gap-5 py-6"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4d8cff] text-[#050507]">
                      <Check className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-4xl font-extrabold uppercase tracking-[0.02em] text-white">
                        Brief Prepared for {SITE_CONFIG.brandName}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#a1a8b8] max-w-lg">
                        Thanks, {name}. Your inquiry details are validated locally — send them
                        directly via email or WhatsApp below to start the conversation.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={buildWhatsAppHref()}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#050507] transition-colors hover:bg-[#4d8cff] hover:text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-[#4d8cff]"
                      >
                        <Mail className="h-4 w-4" />
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50 hover:text-white px-3 py-2"
                      >
                        Edit Brief
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="block space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                          Your Name *
                        </span>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Mehta"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4d8cff] focus:outline-none transition-colors"
                        />
                      </label>

                      <label className="block space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                          Email Address *
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@brand.com"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4d8cff] focus:outline-none transition-colors"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="block space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                          Project Type
                        </span>
                        <select
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full rounded-xl border border-white/12 bg-[#0f1118] px-4 py-3 text-sm text-white focus:border-[#4d8cff] focus:outline-none transition-colors"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block space-y-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                          Target Timeline
                        </span>
                        <input
                          type="text"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          placeholder="e.g. Next 2 weeks / Ongoing"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4d8cff] focus:outline-none transition-colors"
                        />
                      </label>
                    </div>

                    <label className="block space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                        Project Brief &amp; References *
                      </span>
                      <textarea
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Tell me about the footage, vibe, aspect ratios, deliverables, and any reference links..."
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#4d8cff] focus:outline-none transition-colors"
                      />
                    </label>

                    {error && (
                      <p role="alert" className="font-mono text-[11px] text-rose-400">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                        {SITE_CONFIG.availability}
                      </span>
                      <MagneticButton>
                        <button
                          type="submit"
                          className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-all duration-300 hover:bg-[#4d8cff] hover:text-white"
                        >
                          Prepare Inquiry
                          <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Official RUDRA VISUALS Footer */}
        <footer className="border-t border-white/[0.1] pt-10 pb-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <button
                type="button"
                onClick={onNavigateHome}
                className="font-display text-4xl sm:text-5xl font-black uppercase tracking-[0.06em] text-white transition-colors hover:text-[#82b0ff]"
              >
                {SITE_CONFIG.brandName}
              </button>
              <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#cfd6e3]/80">
                &ldquo;{SITE_CONFIG.footerLine}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline hover:text-white transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="link-underline hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>{SITE_CONFIG.copyright}</span>
            <span>{SITE_CONFIG.identity}</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
