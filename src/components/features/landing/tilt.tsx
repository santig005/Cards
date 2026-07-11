'use client'

import { useRef, type ReactNode } from 'react'

interface TiltProps {
  children: ReactNode
  className?: string
  /** Grados máximos de inclinación */
  max?: number
}

/**
 * Inclinación 3D que sigue al cursor, con retorno suave al salir.
 * Escribe transform directo al DOM (sin re-render por mousemove).
 */
export function Tilt({ children, className = '', max = 10 }: TiltProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg)`
    el.style.transition = 'transform .1s ease-out'
  }

  const handleLeave = (): void => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)'
    el.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)'
  }

  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
