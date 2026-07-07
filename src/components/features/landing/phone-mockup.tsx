'use client'

import { useEffect, useRef, useState } from 'react'
import { ScrollRotate } from './scroll-rotate'
import { Tilt } from './tilt'

const TOTAL_STAMPS = 10
const FILLED_STAMPS = 7

/**
 * Mockup de teléfono con la tarjeta de Sellio en vivo:
 * - tilt 3D siguiendo el cursor
 * - los sellos se "estampan" en secuencia al entrar al viewport
 * - barra de progreso que se llena y aviso de premio que aparece al final
 */
export function PhoneMockup(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative w-[240px] sm:w-[256px] animate-float" style={{ animationDelay: '1s' }}>
      {/* Glow detrás del teléfono */}
      <div className="absolute inset-0 blur-3xl bg-amber-500/15 rounded-full scale-125 pointer-events-none" />

      <ScrollRotate>
      <Tilt max={7}>
        {/* Marco */}
        <div className="relative bg-stone-900 rounded-[44px] p-3 border border-stone-700 shadow-[0_50px_100px_-20px_rgb(0_0_0_/_0.8)]">
          {/* Pantalla */}
          <div className="relative bg-[#0c0a09] rounded-[36px] overflow-hidden screen-sheen" style={{ aspectRatio: '9/19.5' }}>
            {/* Status bar */}
            <div className="h-8 bg-stone-950 flex items-center justify-between px-6 pt-2">
              <span className="text-stone-400 text-[10px]">9:41</span>
              <div className="flex gap-1 items-center">
                <div className="w-4 h-2 border border-stone-500 rounded-sm overflow-hidden">
                  <div className="w-3/4 h-full bg-amber-400 rounded-sm" />
                </div>
              </div>
            </div>

            {/* Contenido de la app */}
            <div className="p-4 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-stone-400 text-[10px]">Tu tarjeta</p>
                  <p className="text-stone-100 font-bold text-sm">Café El Rincón</p>
                </div>
                <div className="w-7 h-7 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                  <span className="text-amber-400 text-[10px] font-bold">M</span>
                </div>
              </div>

              {/* Tarjeta de fidelización */}
              <div
                className="rounded-2xl p-5 relative overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #b45309 0%, #d97706 45%, #f59e0b 70%, #b45309 100%)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                />
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-amber-900/70 text-[9px] uppercase tracking-widest font-bold">SELLIO</p>
                      <p className="text-stone-950 font-bold text-sm">Café El Rincón</p>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-stone-950/20 flex items-center justify-center text-stone-950 font-black text-sm">
                      C
                    </div>
                  </div>

                  {/* Sellos — se estampan en secuencia */}
                  <div className="grid grid-cols-5 gap-1.5 mb-3">
                    {Array.from({ length: TOTAL_STAMPS }).map((_, i) => {
                      const filled = i < FILLED_STAMPS
                      return (
                        <div
                          key={i}
                          className={`w-full aspect-square rounded-full flex items-center justify-center text-[8px] ${
                            filled
                              ? 'bg-stone-950/30 text-stone-950/70'
                              : 'bg-stone-950/10 border border-stone-950/20'
                          }`}
                        >
                          {filled && active && (
                            <span className="stamp-in" style={{ '--stamp-delay': `${300 + i * 140}ms` } as React.CSSProperties}>
                              ✓
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <p className="text-stone-950/60 text-[9px]">
                    {FILLED_STAMPS}/{TOTAL_STAMPS} · Café gratis al completar
                  </p>
                </div>
              </div>

              {/* Progreso */}
              <div className="bg-stone-900 rounded-xl p-3">
                <div className="flex justify-between text-[10px] text-stone-400 mb-1.5">
                  <span>Progreso</span>
                  <span className="text-amber-400 font-semibold">
                    {FILLED_STAMPS}/{TOTAL_STAMPS}
                  </span>
                </div>
                <div className="h-1.5 bg-stone-800 rounded-full overflow-hidden">
                  {active && (
                    <div className="h-full w-[70%] bg-gradient-to-r from-amber-500 to-amber-400 rounded-full fill-bar" />
                  )}
                </div>
              </div>

              {/* Aviso de premio — aparece cuando terminan de estamparse los sellos */}
              <div
                className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 flex items-center gap-2 transition-all duration-500"
                style={{
                  opacity: active ? 1 : 0,
                  transform: active ? 'translateY(0)' : 'translateY(8px)',
                  transitionDelay: `${300 + FILLED_STAMPS * 140 + 200}ms`,
                }}
              >
                <span className="text-amber-400 text-sm">🏆</span>
                <p className="text-[10px] text-amber-300">
                  ¡Te faltan <strong>3 sellos</strong> para tu café gratis!
                </p>
              </div>
            </div>
          </div>

          {/* Home indicator */}
          <div className="h-6 flex items-center justify-center">
            <div className="w-24 h-1 bg-stone-600 rounded-full" />
          </div>
        </div>
      </Tilt>
      </ScrollRotate>
    </div>
  )
}
