import Link from 'next/link'
import { CountUp } from './count-up'
import { CursorGlow } from './cursor-glow'
import { Magnetic } from './magnetic'
import { PhoneMockup } from './phone-mockup'

/** Headline con cada palabra subiendo desde su máscara, escalonada. */
function AnimatedHeadline(): React.JSX.Element {
  const lineOne = ['Fidelizá', 'a', 'tus', 'clientes.']
  const lineTwo = ['Sin', 'tarjetas', 'físicas.']

  return (
    <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.08] tracking-tight mb-6">
      <span className="text-stone-100">
        {lineOne.map((word, i) => (
          <span key={word} className="word-mask">
            <span className="word-rise" style={{ '--word-delay': `${i * 80}ms` } as React.CSSProperties}>
              {word}
            </span>
            {i < lineOne.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </span>
      <br />
      <span>
        {lineTwo.map((word, i) => (
          <span key={word} className="word-mask">
            {/* El shimmer va en cada palabra: background-clip:text no pinta a
                través de hijos con overflow+transform (los word-mask). */}
            <span
              className="word-rise shimmer-gold"
              style={{ '--word-delay': `${(lineOne.length + i) * 80 + 100}ms` } as React.CSSProperties}
            >
              {word}
            </span>
            {i < lineTwo.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </span>
    </h1>
  )
}

const STATS = [
  { end: 1000, suffix: '+', label: 'negocios activos' },
  { end: 40000, suffix: '+', label: 'clientes fidelizados' },
  { end: 98, suffix: '%', label: 'de retención' },
] as const

export function Hero(): React.JSX.Element {
  return (
    <section className="relative bg-gradient-to-br from-stone-950 via-[#1a0e00] to-stone-950 pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Aurora: blobs de luz que derivan */}
      <div className="aurora-a w-[520px] h-[520px] top-[-10%] left-[5%]" />
      <div className="aurora-b w-[620px] h-[620px] bottom-[-25%] right-[0%]" />

      {/* Rejilla fina con máscara radial */}
      <div className="absolute inset-0 grid-fade" />

      {/* Luz que sigue al cursor */}
      <CursorGlow />

      <div className="relative max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-14 items-center">
        {/* ── Columna izquierda: copy ── */}
        <div className="text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/25 bg-amber-500/[0.06] text-amber-400 text-[13px] font-medium mb-7 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            Fidelización digital para negocios
          </div>

          <AnimatedHeadline />

          <p className="text-lg text-stone-400 max-w-lg mx-auto md:mx-0 mb-9 leading-relaxed animate-fade-up stagger-4">
            Creá tu programa de sellos digital en 2 minutos. Tus clientes acumulan
            puntos con su celular — sin apps, sin fricción.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-12 animate-fade-up stagger-5">
            <Magnetic>
              <Link
                href="/registro"
                className="btn-shine h-12 px-7 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-base hover:from-amber-400 hover:to-amber-500 transition-colors shadow-[0_8px_24px_-4px_rgb(245_158_11_/_0.5)] flex items-center gap-2"
              >
                Empezar gratis
                <span aria-hidden>→</span>
              </Link>
            </Magnetic>
            <a
              href="#como-funciona"
              className="h-12 px-7 rounded-xl border border-stone-700/80 bg-stone-900/40 text-stone-300 font-semibold text-base hover:border-amber-500/40 hover:text-stone-100 hover:bg-stone-900/70 transition-all flex items-center gap-2"
            >
              Ver cómo funciona
            </a>
          </div>

          {/* Stats con contador animado */}
          <div className="flex items-start justify-center md:justify-start gap-8 sm:gap-10 animate-fade-up stagger-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-black tabular-nums bg-gradient-to-b from-amber-300 to-amber-500 bg-clip-text text-transparent">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="text-[11px] text-stone-500 uppercase tracking-[0.14em] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Columna derecha: mockup ── */}
        <div className="relative flex justify-center" style={{ perspective: '1200px' }}>
          <PhoneMockup />

          {/* Chip flotante: sello registrado */}
          <div className="chip-float-a absolute top-[1%] left-0 sm:left-[4%] lg:top-[6%] lg:-left-8 glass-dark rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-[0_16px_40px_-10px_rgb(0_0_0_/_0.6)] animate-fade-up stagger-5">
            <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-sm">
              ☕
            </div>
            <div>
              <p className="text-stone-100 text-xs font-bold leading-tight">+1 sello registrado</p>
              <p className="text-stone-500 text-[10px]">Café El Rincón · ahora</p>
            </div>
          </div>

          {/* Chip flotante: premio */}
          <div className="chip-float-b absolute bottom-[2%] -right-2 sm:right-[2%] lg:bottom-[16%] lg:-right-4 glass-dark rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-[0_16px_40px_-10px_rgb(0_0_0_/_0.6)] animate-fade-up stagger-6">
            <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-sm">
              🏆
            </div>
            <div>
              <p className="text-stone-100 text-xs font-bold leading-tight">¡Premio desbloqueado!</p>
              <p className="text-stone-500 text-[10px]">Martina canjeó un café gratis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
