'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  /** Valor final del contador */
  end: number
  /** Sufijo visual, ej. "+" o "%" */
  suffix?: string
  /** Duración en ms */
  duration?: number
}

const easeOutExpo = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/**
 * Cuenta de 0 a `end` con easing cuando entra al viewport.
 * Formatea con separador de miles es-CO (1.000).
 */
export function CountUp({ end, suffix = '', duration = 1600 }: CountUpProps): React.JSX.Element {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setValue(end)
          return
        }

        const start = performance.now()
        const tick = (now: number): void => {
          const progress = Math.min((now - start) / duration, 1)
          setValue(Math.round(end * easeOutExpo(progress)))
          if (progress < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end, duration])

  return (
    <span ref={ref}>
      {value.toLocaleString('es-CO')}
      {suffix}
    </span>
  )
}
