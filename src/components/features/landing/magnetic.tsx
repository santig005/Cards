'use client'

import { useRef, type ReactNode } from 'react'

interface MagneticProps {
  children: ReactNode
  className?: string
  /** Cuánto se desplaza hacia el cursor (px máx aprox) */
  strength?: number
}

/**
 * Efecto magnético: el contenido se desliza sutilmente hacia el cursor
 * y vuelve con un ease elástico al salir.
 */
export function Magnetic({ children, className = '', strength = 0.25 }: MagneticProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
    el.style.transition = 'transform .15s ease-out'
  }

  const handleLeave = (): void => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0, 0)'
    el.style.transition = 'transform .5s cubic-bezier(.34,1.56,.64,1)'
  }

  return (
    <div ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className={`inline-block ${className}`}>
      {children}
    </div>
  )
}
