import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface ClipRevealProps {
  children: ReactNode
  className?: string
  direction?: 'up' | 'left' | 'right' | 'center'
  delay?: number
  duration?: number
  parallax?: boolean
  start?: string
}

const INITIAL_CLIPS: Record<NonNullable<ClipRevealProps['direction']>, string> = {
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(18% 12% 18% 12%)',
}

export function ClipReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 1.05,
  parallax = false,
  start = 'top 86%',
}: ClipRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotionPref()

  useEffect(() => {
    const wrapper = wrapperRef.current
    const inner = innerRef.current
    if (!wrapper || !inner || reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        { clipPath: INITIAL_CLIPS[direction] },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration,
          delay,
          ease: 'power4.inOut',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: wrapper,
            start,
            once: true,
          },
        }
      )

      gsap.fromTo(
        inner,
        { scale: 1.12 },
        {
          scale: 1,
          duration: duration * 1.15,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: wrapper,
            start,
            once: true,
          },
        }
      )

      if (parallax) {
        gsap.fromTo(
          inner,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        )
      }
    }, wrapper)

    return () => ctx.revert()
  }, [direction, delay, duration, parallax, start, reducedMotion])

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  )
}
