'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface ScrollRotateProps {
  children: ReactNode
  className?: string
}

/**
 * Rotación 3D ligada al scroll, estilo página de producto (Apple/Huawei):
 * el elemento gira sobre su eje Y (con algo de X y parallax) según su
 * posición relativa al centro del viewport. rAF + transform directo al
 * DOM, sin re-renders. El padre debe aportar `perspective`.
 */
export function ScrollRotate({ children, className = '' }: ScrollRotateProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = (): void => {
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elCenter = rect.top + rect.height / 2
      // p: -1 (elemento abajo, entrando) → 0 (centrado) → 1 (saliendo arriba)
      const p = Math.max(-1, Math.min(1, (viewportCenter - elCenter) / window.innerHeight))
      const rotateY = p * 34
      const rotateX = p * -7
      const translateY = p * -14
      el.style.transform = `translateY(${translateY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`
    }
    const onScroll = (): void => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}
