import {
  Coffee,
  Croissant,
  Dumbbell,
  Flower2,
  IceCreamCone,
  PawPrint,
  Pizza,
  Scissors,
  Shirt,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react'

const BUSINESS_TYPES: { label: string; icon: LucideIcon }[] = [
  { label: 'Cafeterías', icon: Coffee },
  { label: 'Restaurantes', icon: UtensilsCrossed },
  { label: 'Barberías', icon: Scissors },
  { label: 'Heladerías', icon: IceCreamCone },
  { label: 'Salones de belleza', icon: Flower2 },
  { label: 'Panaderías', icon: Croissant },
  { label: 'Pizzerías', icon: Pizza },
  { label: 'Gimnasios', icon: Dumbbell },
  { label: 'Veterinarias', icon: PawPrint },
  { label: 'Lavanderías', icon: Shirt },
]

/**
 * Franja marquee de pills con icono: los rubros que usan Sellio.
 * Layout con utilidades core de Tailwind (flex/w-max) + animate-marquee
 * registrada en @theme; la lista va duplicada para el loop infinito.
 */
export function Marquee(): React.JSX.Element {
  return (
    <section className="bg-sellio-bg-soft border-y border-sellio-border-soft py-9 overflow-hidden">
      <p className="text-center text-sellio-muted-light text-[11px] font-semibold uppercase tracking-[0.22em] mb-6">
        Programas de fidelización activos en
      </p>

      <div className="relative overflow-hidden">
        {/* Fades laterales */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-sellio-bg-soft to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-sellio-bg-soft to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 pr-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-4" aria-hidden={copy === 1}>
              {BUSINESS_TYPES.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-sellio-border bg-white px-5 py-2.5 text-sm font-medium text-sellio-ink-soft transition-colors hover:border-sellio-primary/40 hover:text-sellio-ink cursor-default"
                >
                  <Icon className="w-4 h-4 text-sellio-primary/80" strokeWidth={1.8} aria-hidden />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
