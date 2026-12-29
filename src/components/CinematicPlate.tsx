import { useEffect, useRef, useState } from 'react'
import { Film, Play } from 'lucide-react'

interface CinematicPlateProps {
  title: string
  meta?: string
  duration?: string
  aspectRatio?: string
  videoSrc?: string
  posterSrc?: string
  expectedPath?: string
  accentFrom?: string
  accentVia?: string
  accentTo?: string
  hovered?: boolean
  showPlaceholderBadge?: boolean
  showPlayHint?: boolean
  className?: string
  compact?: boolean
}

function formatTimecode(frameCount: number): string {
  const fps = 24
  const totalSeconds = Math.floor(frameCount / fps)
  const frames = frameCount % fps
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`
}

export function CinematicPlate({
  title,
  meta,
  duration = '00:45',
  aspectRatio = '16:9',
  videoSrc = '',
  posterSrc = '',
  expectedPath,
  accentFrom = '#0f1d38',
  accentVia = '#254a8a',
  accentTo = '#07080d',
  hovered = false,
  showPlaceholderBadge = true,
  showPlayHint = false,
  className = '',
  compact = false,
}: CinematicPlateProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [frame, setFrame] = useState(0)

  // Lazy hover playback if real video URL is supplied
  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoSrc) return
    if (hovered) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [hovered, videoSrc])

  // Simulated running timecode on hover for replaceable plates
  useEffect(() => {
    if (!hovered || videoSrc) return
    const id = window.setInterval(() => {
      setFrame((prev) => (prev + 3) % (24 * 60))
    }, 125)
    return () => window.clearInterval(id)
  }, [hovered, videoSrc])

  if (videoSrc) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#07080c] ${className}`}>
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc || undefined}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
      </div>
    )
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#07080d] select-none ${className}`}
    >
      {/* Living atmospheric gradient plate */}
      <div
        className={`absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hovered ? 'scale-110' : 'animate-plate-breathe'
        }`}
        style={{
          background: `
            radial-gradient(ellipse 85% 70% at ${hovered ? '68% 28%' : '32% 72%'}, ${accentVia}66 0%, transparent 58%),
            radial-gradient(ellipse 70% 60% at 80% 80%, rgba(207,214,227,0.12) 0%, transparent 55%),
            linear-gradient(140deg, ${accentFrom} 0%, #090b12 52%, ${accentTo} 100%)
          `,
        }}
      />

      {/* Anamorphic light streak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-20%] top-1/2 -translate-y-1/2 h-[2px] opacity-60 transition-all duration-700"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(77,140,255,0.45) 38%, rgba(255,255,255,0.75) 50%, rgba(77,140,255,0.45) 62%, transparent 100%)',
          boxShadow: hovered ? '0 0 42px 8px rgba(77,140,255,0.35)' : '0 0 28px 4px rgba(77,140,255,0.18)',
          transform: `translateY(-50%) rotate(${hovered ? '-4deg' : '-8deg'}) scaleX(${hovered ? 1.15 : 0.9})`,
        }}
      />

      {/* Subtle moving scanline sheen on hover */}
      {hovered && (
        <div
          aria-hidden="true"
          className="animate-scanline pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#82b0ff]/[0.07] to-transparent h-1/2"
        />
      )}

      {/* Architectural viewfinder frame lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 sm:inset-4">
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/25" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/25" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/25" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/25" />
      </div>

      {/* Subtle poster background if provided */}
      {posterSrc && (
        <img
          src={posterSrc}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        />
      )}

      {/* Center cinematic emblem & replaceable media indicator */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        {showPlayHint && (
          <div
            className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/35 backdrop-blur-md transition-all duration-500 ${
              hovered ? 'scale-110 border-[#4d8cff] bg-[#4d8cff]/20' : ''
            }`}
          >
            <Play className="h-4 w-4 translate-x-[1px] text-white" />
          </div>
        )}

        {!compact && (
          <div className="flex flex-col items-center gap-1.5">
            {showPlaceholderBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#cfd6e3]/90 backdrop-blur-md">
                <Film className="h-3 w-3 text-[#4d8cff]" />
                Replaceable Media Plate
              </span>
            )}
            <span className="font-mono text-[10px] tracking-[0.14em] text-white/45">
              {meta || `${aspectRatio} · ${duration}`}
            </span>
            {expectedPath && hovered && (
              <span className="mt-0.5 hidden sm:inline-block rounded bg-black/55 px-2 py-0.5 font-mono text-[9px] text-[#82b0ff]/85">
                {expectedPath}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Live corner HUD */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hovered ? 'bg-[#4d8cff] animate-rec-pulse' : 'bg-white/35'
            }`}
          />
          {hovered ? 'PREVIEW' : aspectRatio}
        </span>
        <span>{hovered ? formatTimecode(frame) : duration}</span>
      </div>

      {/* Bottom dark vignette for legible overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050507]/95 via-[#050507]/45 to-transparent"
      />
    </div>
  )
}
