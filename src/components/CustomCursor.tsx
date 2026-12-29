import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useIsFinePointer, useReducedMotionPref } from '../hooks/useReducedMotionPref'

type CursorMode = 'default' | 'magnetic' | 'play' | 'project'

export function CustomCursor() {
  const isFine = useIsFinePointer()
  const reducedMotion = useReducedMotionPref()
  const enabled = isFine && !reducedMotion

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<CursorMode>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor')
      return
    }
    document.body.classList.add('has-custom-cursor')

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' })
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' })
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' })

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setVisible(true)
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, video')
      if (!target) {
        setMode('default')
        return
      }
      const explicit = target.getAttribute('data-cursor')
      if (explicit === 'play') setMode('play')
      else if (explicit === 'project') setMode('project')
      else if (explicit === 'magnetic' || target.tagName === 'A' || target.tagName === 'BUTTON') {
        setMode('magnetic')
      } else if (target.tagName === 'VIDEO') {
        setMode('play')
      } else {
        setMode('default')
      }
    }

    const onLeaveWindow = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeaveWindow)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeaveWindow)
    }
  }, [enabled])

  if (!enabled) return null

  const label = mode === 'play' ? 'PLAY' : mode === 'project' ? 'VIEW PROJECT' : ''
  const isExpanded = mode === 'play' || mode === 'project'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-[2px] transition-[width,height,background-color,border-color,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          opacity: visible ? 1 : 0,
          width: mode === 'project' ? 104 : mode === 'play' ? 84 : mode === 'magnetic' ? 54 : 34,
          height: mode === 'project' ? 104 : mode === 'play' ? 84 : mode === 'magnetic' ? 54 : 34,
          backgroundColor: isExpanded
            ? 'rgba(77, 140, 255, 0.92)'
            : mode === 'magnetic'
              ? 'rgba(207, 214, 227, 0.08)'
              : 'rgba(207, 214, 227, 0.02)',
          borderColor: isExpanded
            ? 'rgba(130, 176, 255, 0.95)'
            : mode === 'magnetic'
              ? 'rgba(130, 176, 255, 0.65)'
              : 'rgba(207, 214, 227, 0.42)',
        }}
      >
        {label && (
          <span className="font-mono text-[9.5px] font-medium tracking-[0.16em] text-[#050507] text-center leading-tight px-2">
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-200"
        style={{ opacity: visible && !isExpanded ? 1 : 0 }}
      />
    </div>
  )
}
