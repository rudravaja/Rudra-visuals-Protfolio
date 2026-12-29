import { useRef, type ReactNode } from 'react'
import { useIsFinePointer, useReducedMotionPref } from '../../hooks/useReducedMotionPref'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  cursorType?: string
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  cursorType = 'magnetic',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isFine = useIsFinePointer()
  const reducedMotion = useReducedMotionPref()

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFine || reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    ref.current.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`
  }

  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate3d(0px, 0px, 0px)'
  }

  return (
    <div
      ref={ref}
      data-cursor={cursorType}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
