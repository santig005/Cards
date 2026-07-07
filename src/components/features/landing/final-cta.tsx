import Link from 'next/link'
import { Magnetic } from './magnetic'
import { Reveal } from './reveal'

export function FinalCta(): React.JSX.Element {
  return (
    <section className="bg-gradient-to-br from-amber-900 via-[#3d2200] to-stone-950 py-28 relative overflow-hidden">
      {/* Aurora también acá, más tenue */}
      <div className="aurora-a w-[480px] h-[480px] top-[-30%] left-[20%]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #fcd34d 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-black text-stone-100 mb-6 leading-tight">
            Empezá a fidelizar hoy
          </h2>
          <p className="text-stone-400 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Sin tarjeta de crédito. Sin instalaciones. Listo en 2 minutos.
          </p>

          <Magnetic strength={0.3}>
            <Link
              href="/registro"
              className="inline-flex items-center h-14 px-10 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 font-black text-lg hover:from-amber-300 hover:to-amber-400 transition-colors shadow-[0_12px_40px_-8px_rgb(245_158_11_/_0.6)] animate-glow"
            >
              Crear mi cuenta gratis →
            </Link>
          </Magnetic>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-12 pt-8 border-t border-amber-500/10">
            <p className="text-stone-500 text-sm mb-4">Usado por negocios en</p>
            <div className="flex items-center justify-center gap-6 text-base">
              <span className="text-stone-300 font-medium">🇨🇴 Colombia</span>
              <span className="text-stone-700">·</span>
              <span className="text-stone-400 font-medium">🇲🇽 México</span>
              <span className="text-stone-700">·</span>
              <span className="text-stone-400 font-medium">🇦🇷 Argentina</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
