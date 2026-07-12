import Link from 'next/link'
import { Reveal } from './reveal'

const FREE_ITEMS = [
  '1 programa de fidelización',
  'Clientes ilimitados',
  'QR único para tu negocio',
  'Dashboard con métricas básicas',
  'Sin comisiones',
]

const PRO_ITEMS = [
  'Todo lo del plan gratis',
  'Múltiples programas',
  'Notificaciones push a clientes',
  'Apple Wallet / Google Wallet',
  'Analytics avanzados',
  'API para integrar con tu POS',
]

export function Pricing(): React.JSX.Element {
  return (
    <section id="precios" className="bg-sellio-bg border-t border-sellio-border-soft py-24">
      <div className="max-w-4xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-sellio-primary text-[13px] font-bold uppercase tracking-[0.18em] mb-3">Precios</p>
          <h2 className="text-4xl md:text-5xl font-bold text-sellio-ink mb-4">Precios simples</h2>
          <p className="text-sellio-ink-soft text-lg">Sin sorpresas. Sin comisiones.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Plan gratis — destacado */}
          <Reveal>
            <div className="bg-sellio-card rounded-sellio-2xl p-8 border-2 border-sellio-primary shadow-sellio-primary relative overflow-hidden h-full">
              <div className="absolute top-6 right-6">
                <span className="bg-sellio-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </span>
              </div>

              <div className="mb-6">
                <p className="text-sellio-primary font-bold text-sm uppercase tracking-widest mb-2">Gratis</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-bold text-sellio-ink">$0</span>
                  <span className="text-sellio-muted mb-2">/mes</span>
                </div>
                <p className="text-sellio-ink-soft text-sm">Siempre gratis. Sin tarjeta de crédito.</p>
              </div>

              <ul className="space-y-3 mb-8">
                {FREE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sellio-ink-soft text-sm">
                    <span className="w-5 h-5 rounded-full bg-sellio-primary-soft border border-sellio-primary/25 flex items-center justify-center text-sellio-primary text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/registro"
                className="btn-shine w-full h-12 rounded-sellio-pill bg-sellio-primary text-white font-semibold text-base hover:bg-sellio-primary-hover transition-all hover:scale-[1.02] active:scale-[0.99] shadow-sellio-primary flex items-center justify-center"
              >
                Empezar gratis →
              </Link>
            </div>
          </Reveal>

          {/* Plan Pro */}
          <Reveal delay={150}>
            <div className="bg-sellio-card rounded-sellio-2xl p-8 border border-sellio-border shadow-sellio-sm relative opacity-80 h-full">
              <div className="absolute top-6 right-6">
                <span className="bg-sellio-border-soft text-sellio-muted text-xs font-bold px-3 py-1 rounded-full border border-sellio-border">
                  PRÓXIMAMENTE
                </span>
              </div>

              <div className="mb-6">
                <p className="text-sellio-muted font-bold text-sm uppercase tracking-widest mb-2">Pro</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-bold text-sellio-muted-light">$XX</span>
                  <span className="text-sellio-muted-light mb-2">/mes</span>
                </div>
                <p className="text-sellio-muted-light text-sm">Precio por confirmar.</p>
              </div>

              <ul className="space-y-3 mb-8">
                {PRO_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sellio-muted-light text-sm">
                    <span className="w-5 h-5 rounded-full bg-sellio-border-soft border border-sellio-border flex items-center justify-center text-sellio-muted-light text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                disabled
                className="w-full h-12 rounded-sellio-pill bg-sellio-border-soft text-sellio-muted-light font-semibold text-base cursor-not-allowed flex items-center justify-center border border-sellio-border"
              >
                Próximamente
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
