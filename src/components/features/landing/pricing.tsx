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
    <section id="precios" className="bg-stone-50 border-t border-stone-200/70 py-24">
      <div className="max-w-4xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-amber-600 text-[13px] font-bold uppercase tracking-[0.18em] mb-3">Precios</p>
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">Precios simples</h2>
          <p className="text-stone-500 text-lg">Sin sorpresas. Sin comisiones.</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Plan gratis — borde con gradiente animado */}
          <Reveal>
            <div className="gradient-border bg-white rounded-3xl p-8 shadow-[0_8px_40px_-8px_rgb(245_158_11_/_0.25)] relative overflow-hidden h-full">
              <div className="absolute top-6 right-6">
                <span className="bg-amber-500 text-stone-950 text-xs font-black px-3 py-1 rounded-full">
                  POPULAR
                </span>
              </div>

              <div className="mb-6">
                <p className="text-amber-600 font-bold text-sm uppercase tracking-widest mb-2">Gratis</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-black text-stone-900">$0</span>
                  <span className="text-stone-400 mb-2">/mes</span>
                </div>
                <p className="text-stone-500 text-sm">Siempre gratis. Sin tarjeta de crédito.</p>
              </div>

              <ul className="space-y-3 mb-8">
                {FREE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-stone-700 text-sm">
                    <span className="w-5 h-5 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-600 text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/registro"
                className="btn-shine w-full h-12 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-base hover:from-amber-400 hover:to-amber-500 transition-all hover:scale-[1.02] active:scale-[0.99] shadow-[0_4px_16px_-4px_rgb(245_158_11_/_0.5)] flex items-center justify-center"
              >
                Empezar gratis →
              </Link>
            </div>
          </Reveal>

          {/* Plan Pro */}
          <Reveal delay={150}>
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm relative opacity-80 h-full">
              <div className="absolute top-6 right-6">
                <span className="bg-stone-100 text-stone-500 text-xs font-bold px-3 py-1 rounded-full border border-stone-200">
                  PRÓXIMAMENTE
                </span>
              </div>

              <div className="mb-6">
                <p className="text-stone-500 font-bold text-sm uppercase tracking-widest mb-2">Pro</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-black text-stone-400">$XX</span>
                  <span className="text-stone-400 mb-2">/mes</span>
                </div>
                <p className="text-stone-400 text-sm">Precio por confirmar.</p>
              </div>

              <ul className="space-y-3 mb-8">
                {PRO_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-stone-400 text-sm">
                    <span className="w-5 h-5 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                disabled
                className="w-full h-12 rounded-xl bg-stone-100 text-stone-400 font-bold text-base cursor-not-allowed flex items-center justify-center border border-stone-200"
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
