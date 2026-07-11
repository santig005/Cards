'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/**
 * Navbar fija: transparente arriba, glass al scrollear,
 * con barra de progreso de lectura en el borde inferior.
 */
export function LandingNavbar(): React.JSX.Element {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = (): void => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur-xl border-b border-amber-500/10 shadow-[0_8px_30px_-12px_rgb(0_0_0_/_0.5)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-[0_4px_12px_-2px_rgb(245_158_11_/_0.5)] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
            <span className="text-stone-950 font-black text-sm">S</span>
          </div>
          <span className="font-bold text-stone-100 text-lg tracking-tight">Sellio</span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-stone-400">
          {[
            { label: 'Cómo funciona', href: '#como-funciona' },
            { label: 'Funciones', href: '#features' },
            { label: 'Precios', href: '#precios' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative hover:text-amber-400 transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-stone-400 hover:text-stone-100 transition-colors hidden md:block"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/registro"
            className="btn-shine h-9 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-sm font-bold hover:from-amber-400 hover:to-amber-500 transition-all hover:scale-[1.04] active:scale-[0.98] shadow-[0_4px_12px_-2px_rgb(245_158_11_/_0.4)] flex items-center"
          >
            Empezar gratis →
          </Link>
        </div>
      </div>

      {/* Barra de progreso de scroll */}
      <div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300"
        style={{ width: `${progress * 100}%`, opacity: scrolled ? 1 : 0, transition: 'opacity .3s' }}
      />
    </nav>
  )
}
