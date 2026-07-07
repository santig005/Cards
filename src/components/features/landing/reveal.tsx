'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Retardo en ms para escalonar elementos hermanos */
  delay?: number
  className?: string
  /** Umbral de visibilidad para disparar (0–1) */
  threshold?: number
}

/**
 * Envuelve contenido y lo revela (fade + rise + de-blur) la primera vez
 * que entra al viewport. Sin dependencias: IntersectionObserver + CSS.
 */
export function Reveal({ children, delay = 0, className = '', threshold = 0.15 }: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Visible al intersectar, o si quedó por encima del viewport
        // (ej. salto directo por anchor): no dejar contenido oculto atrás.
        if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}
