import Link from 'next/link'
import { AR, CO, MX } from 'country-flag-icons/react/3x2'
import { Magnetic } from './magnetic'
import { Reveal } from './reveal'

/* Banderas SVG: los emoji de bandera no se renderizan en Windows. */
const COUNTRIES = [
  { name: 'Colombia', Flag: CO, highlight: true },
  { name: 'México', Flag: MX, highlight: false },
  { name: 'Argentina', Flag: AR, highlight: false },
]

export function FinalCta(): React.JSX.Element {
  return (
    <section className="bg-sellio-primary py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Empieza a fidelizar hoy
          </h2>
          <p className="text-white/75 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Sin tarjeta de crédito. Sin instalaciones. Listo en 2 minutos.
          </p>

          <Magnetic strength={0.3}>
            <Link
              href="/registro"
              className="btn-shine inline-flex items-center h-14 px-10 rounded-sellio-pill bg-white text-sellio-primary font-bold text-lg hover:bg-sellio-bg-soft transition-colors shadow-sellio-lg"
            >
              Crear mi cuenta gratis →
            </Link>
          </Magnetic>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 pt-8 border-t border-white/15">
            <p className="text-white/70 text-sm mb-4">Usado por negocios en</p>
            <div className="flex items-center justify-center gap-7 text-base">
              {COUNTRIES.map(({ name, Flag, highlight }) => (
                <span
                  key={name}
                  className={`flex items-center gap-2 font-medium ${highlight ? 'text-white' : 'text-white/80'}`}
                >
                  <Flag className="w-5 rounded-[3px] shadow-sm" title={name} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
