'use client'

import { useEffect, useRef } from 'react'

/**
 * Luz radial violeta muy sutil que sigue al cursor dentro del hero.
 * Escribe transform directo al DOM vía rAF (sin re-renders).
 */
export function CursorGlow(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    let raf = 0
    const onMove = (e: MouseEvent): void => {
      const rect = parent.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.opacity = '1'
        el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      })
    }
    const onLeave = (): void => {
      el.style.opacity = '0'
    }

    parent.addEventListener('mousemove', onMove)
    parent.addEventListener('mouseleave', onLeave)
    return () => {
      parent.removeEventListener('mousemove', onMove)
      parent.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(circle, rgb(99 91 255 / .07), transparent 60%)',
        willChange: 'transform',
      }}
    />
  )
}
