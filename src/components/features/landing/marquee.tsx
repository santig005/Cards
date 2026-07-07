const BUSINESS_TYPES = [
  '☕ Cafeterías',
  '🍔 Restaurantes',
  '💈 Barberías',
  '🍦 Heladerías',
  '💅 Salones de belleza',
  '🥐 Panaderías',
  '🍕 Pizzerías',
  '🏋️ Gimnasios',
  '🐾 Veterinarias',
  '🧺 Lavanderías',
]

/**
 * Franja marquee infinita con los tipos de negocio que usan Sellio.
 * Pausa al hacer hover. Duplicamos la lista para el loop continuo.
 */
export function Marquee(): React.JSX.Element {
  return (
    <div className="bg-stone-950 border-y border-amber-500/10 py-5 overflow-hidden relative">
      {/* Fades laterales */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-stone-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-stone-950 to-transparent z-10 pointer-events-none" />

      <div className="marquee-track gap-10">
        {[...BUSINESS_TYPES, ...BUSINESS_TYPES].map((type, i) => (
          <span
            key={`${type}-${i}`}
            className="text-stone-500 text-sm font-medium whitespace-nowrap flex items-center gap-10"
            aria-hidden={i >= BUSINESS_TYPES.length}
          >
            {type}
            <span className="text-amber-500/40 text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
