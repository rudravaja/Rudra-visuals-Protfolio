import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

gsap.registerPlugin(ScrollTrigger)

interface SplitTextRevealProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  mode?: 'words' | 'chars'
  className?: string
  itemClassName?: string
  delay?: number
  stagger?: number
  duration?: number
  start?: string
  immediate?: boolean
}

export function SplitTextReveal({
  text,
  as = 'h2',
  mode = 'words',
  className = '',
  itemClassName = '',
  delay = 0,
  stagger = 0.045,
  duration = 0.9,
  start = 'top 86%',
  immediate = false,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotionPref()

  useEffect(() => {
    const el = containerRef.current
    if (!el || reducedMotion) return

    const targets = el.querySelectorAll('.split-unit')
    if (!targets.length) return

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars = {
        yPercent: 112,
        opacity: 0,
        rotateX: mode === 'chars' ? -28 : -12,
        transformOrigin: '50% 100%',
      }

      const toVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration,
        delay,
        stagger,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      }

      if (immediate) {
        gsap.fromTo(targets, fromVars, toVars)
      } else {
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        })
      }
    }, el)

    return () => ctx.revert()
  }, [text, mode, delay, stagger, duration, start, immediate, reducedMotion])

  const Tag = as
  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ')

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
      style={{ perspective: 900 }}
    >
      {tokens.map((token, idx) => {
        const isSpace = mode === 'chars' && token === ' '
        return (
          <span
            key={`${token}-${idx}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top pb-[0.06em]"
            style={{
              marginRight: mode === 'words' && idx < tokens.length - 1 ? '0.26em' : undefined,
            }}
          >
            <span className={`split-unit inline-block will-change-transform ${itemClassName}`}>
              {isSpace ? '\u00A0' : token}
            </span>
          </span>
        )
      })}
    </Tag>
  )
}
