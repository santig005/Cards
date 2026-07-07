import Link from 'next/link'
import { CountUp } from './count-up'
import { Magnetic } from './magnetic'
import { PhoneMockup } from './phone-mockup'

/** Headline con cada palabra subiendo desde su máscara, escalonada. */
function AnimatedHeadline(): React.JSX.Element {
  const lineOne = ['Fidelizá', 'a', 'tus', 'clientes.']
  const lineTwo = ['Sin', 'tarjetas', 'físicas.']

  return (
    <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
      <span className="text-stone-100">
        {lineOne.map((word, i) => (
          <span key={word} className="word-mask">
            <span className="word-rise" style={{ '--word-delay': `${i * 80}ms` } as React.CSSProperties}>
              {word}
            </span>
            {i < lineOne.length - 1 && ' '}
          </span>
        ))}
      </span>
      <br />
      <span className="shimmer-gold">
        {lineTwo.map((word, i) => (
          <span key={word} className="word-mask">
            <span
              className="word-rise"
              style={{ '--word-delay': `${(lineOne.length + i) * 80 + 100}ms` } as React.CSSProperties}
            >
              {word}
            </span>
            {i < lineTwo.length - 1 && ' '}
          </span>
        ))}
      </span>
    </h1>
  )
}

const STATS = [
  { end: 1000, suffix: '+', label: 'negocios' },
  { end: 40000, suffix: '+', label: 'clientes' },
  { end: 98, suffix: '%', label: 'retención' },
] as const

export function Hero(): React.JSX.Element {
  return (
    <section className="relative bg-gradient-to-br from-stone-950 via-[#1a0e00] to-stone-950 pt-32 pb-24 overflow-hidden">
      {/* Aurora: blobs de luz que derivan */}
      <div className="aurora-a w-[520px] h-[520px] top-[-10%] left-[10%]" />
      <div className="aurora-b w-[620px] h-[620px] bottom-[-20%] right-[5%]" />

      {/* Rejilla fina con máscara radial */}
      <div className="absolute inset-0 grid-fade" />

      {/* Patrón de puntos */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #f59e0b 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/5 text-amber-400 text-sm font-medium mb-8 animate-fade-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          Fidelización digital para negocios
        </div>

        <AnimatedHeadline />

        <p className="text-lg md:text-xl text-stone-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-up stagger-4">
          Creá tu programa de sellos digital en 2 minutos.
          <br className="hidden md:block" />
          Tus clientes acumulan puntos con su celular, sin apps.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14 animate-fade-up stagger-5">
          <Magnetic>
            <Link
              href="/registro"
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-base hover:from-amber-400 hover:to-amber-500 transition-colors shadow-[0_8px_24px_-4px_rgb(245_158_11_/_0.5)] flex items-center gap-2 animate-glow"
            >
              Empezar gratis →
            </Link>
          </Magnetic>
          <a
            href="#como-funciona"
            className="h-12 px-8 rounded-xl border border-stone-700 bg-stone-900/50 text-stone-300 font-semibold text-base hover:border-amber-500/40 hover:text-stone-100 transition-all flex items-center gap-2"
          >
            Ver cómo funciona
          </a>
        </div>

        {/* Stats con contador animado */}
        <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-stone-800 animate-fade-up stagger-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-8 py-3 text-center">
              <p className="text-2xl font-black text-amber-400 tabular-nums">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-stone-500 uppercase tracking-widest mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Mockup interactivo */}
        <div className="mt-20" style={{ perspective: '1200px' }}>
          <PhoneMockup />
        </div>
      </div>
    </section>
  )
}
