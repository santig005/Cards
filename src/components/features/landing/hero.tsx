import Link from 'next/link'
import { CountUp } from './count-up'
import { CursorGlow } from './cursor-glow'
import { Magnetic } from './magnetic'
import { PhoneMockup } from './phone-mockup'

/** Headline con cada palabra subiendo desde su máscara, escalonada. */
function AnimatedHeadline(): React.JSX.Element {
  const lineOne = ['Fideliza', 'a', 'tus', 'clientes.']
  const lineTwo = ['Sin', 'tarjetas', 'físicas.']

  return (
    <h1 className="text-[clamp(2.75rem,6vw,4.5rem)] font-normal leading-[0.98] tracking-[-0.03em] mb-6">
      <span className="text-sellio-ink">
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
            <span
              className="word-rise text-sellio-primary font-medium"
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
    <section className="relative bg-sellio-bg pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Luz que sigue al cursor */}
      <CursorGlow />

      <div className="relative max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[1.15fr_1fr] gap-14 items-center">
        {/* ── Columna izquierda: copy ── */}
        <div className="text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sellio-pill border border-sellio-border bg-white text-sellio-primary text-[13px] font-medium mb-7 shadow-sellio-xs animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-sellio-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sellio-primary" />
            </span>
            Fidelización digital para negocios
          </div>

          <AnimatedHeadline />

          <p className="text-lg text-sellio-ink-soft max-w-lg mx-auto md:mx-0 mb-9 leading-relaxed animate-fade-up stagger-4">
            Crea tu programa de sellos digital en 2 minutos. Tus clientes acumulan
            puntos con su celular — sin apps, sin fricción.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-12 animate-fade-up stagger-5">
            <Magnetic>
              <Link
                href="/registro"
                className="btn-shine h-12 px-7 rounded-sellio-pill bg-sellio-primary text-white font-semibold text-base hover:bg-sellio-primary-hover transition-colors shadow-sellio-primary flex items-center gap-2"
              >
                Empezar gratis
                <span aria-hidden>→</span>
              </Link>
            </Magnetic>
            <a
              href="#como-funciona"
              className="h-12 px-7 rounded-sellio-pill border border-sellio-border bg-white text-sellio-ink-soft font-semibold text-base hover:border-sellio-primary/40 hover:text-sellio-ink hover:bg-sellio-bg-soft transition-all flex items-center gap-2"
            >
              Ver cómo funciona
            </a>
          </div>

          {/* Stats con contador animado */}
          <div className="flex items-start justify-center md:justify-start gap-8 sm:gap-10 animate-fade-up stagger-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-bold tabular-nums tracking-[-0.03em] text-sellio-ink">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="text-[11px] text-sellio-muted uppercase tracking-[0.14em] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Columna derecha: mockup ── */}
        <div className="relative flex justify-center" style={{ perspective: '1200px' }}>
          <PhoneMockup />

          {/* Chip flotante: sello registrado */}
          <div className="chip-float-a absolute top-[1%] left-0 sm:left-[4%] lg:top-[6%] lg:-left-8 glass-sellio rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-sellio-lg animate-fade-up stagger-5">
            <div className="w-8 h-8 rounded-full bg-sellio-primary-soft border border-sellio-primary/20 flex items-center justify-center text-sm">
              ☕
            </div>
            <div>
              <p className="text-sellio-ink text-xs font-bold leading-tight">+1 sello registrado</p>
              <p className="text-sellio-muted text-[10px]">Café El Rincón · ahora</p>
            </div>
          </div>

          {/* Chip flotante: premio */}
          <div className="chip-float-b absolute bottom-[2%] -right-2 sm:right-[2%] lg:bottom-[16%] lg:-right-4 glass-sellio rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-sellio-lg animate-fade-up stagger-6">
            <div className="w-8 h-8 rounded-full bg-sellio-primary-soft border border-sellio-primary/20 flex items-center justify-center text-sm">
              🏆
            </div>
            <div>
              <p className="text-sellio-ink text-xs font-bold leading-tight">¡Premio desbloqueado!</p>
              <p className="text-sellio-muted text-[10px]">Martina canjeó un café gratis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
