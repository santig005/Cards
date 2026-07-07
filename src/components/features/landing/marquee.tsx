const BUSINESS_TYPES = [
  'Cafeterías',
  'Restaurantes',
  'Barberías',
  'Heladerías',
  'Salones de belleza',
  'Panaderías',
  'Pizzerías',
  'Gimnasios',
  'Veterinarias',
  'Lavanderías',
]

/**
 * Franja tipo "logo cloud": marquee infinito y discreto con los rubros
 * que usan Sellio. Duplicamos la lista para el loop continuo (la segunda
 * copia va aria-hidden).
 */
export function Marquee(): React.JSX.Element {
  return (
    <section className="bg-stone-950 border-y border-stone-800/60 py-8 overflow-hidden">
      <p className="text-center text-stone-600 text-[11px] font-semibold uppercase tracking-[0.22em] mb-5">
        Programas de fidelización activos en
      </p>

      <div className="relative overflow-hidden">
        {/* Fades laterales */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-stone-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-stone-950 to-transparent z-10 pointer-events-none" />

        <div className="marquee-track items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
              {BUSINESS_TYPES.map((type) => (
                <span key={type} className="flex items-center shrink-0">
                  <span className="text-stone-500 text-base sm:text-lg font-semibold tracking-tight whitespace-nowrap px-7 sm:px-9 hover:text-amber-400/80 transition-colors cursor-default">
                    {type}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-amber-500/50 shrink-0" aria-hidden />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
