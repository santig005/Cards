import { BarChart3, Gift, Globe, MapPin, QrCode, ShieldCheck } from 'lucide-react'
import { Reveal } from './reveal'
import { SpotlightCard } from './spotlight-card'

const CARD_BASE =
  'bg-stone-900/80 border border-stone-800 rounded-2xl p-6 sm:p-7 hover:border-amber-500/30 transition-colors h-full flex flex-col'

function IconBadge({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
      {children}
    </div>
  )
}

/** Mini gráfico decorativo de barras (card del dashboard). */
function MiniChart(): React.JSX.Element {
  const bars = [35, 55, 42, 70, 58, 85, 64, 92]
  return (
    <div className="mt-auto pt-6 flex items-end gap-2 h-24" aria-hidden>
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-md bg-gradient-to-t from-amber-600/30 to-amber-400/70 transition-all duration-300 hover:from-amber-500/50 hover:to-amber-300"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

/** Barra de navegador decorativa (card "sin app"). */
function BrowserPill(): React.JSX.Element {
  return (
    <div className="mt-auto pt-6" aria-hidden>
      <div className="bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-stone-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-stone-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
        </div>
        <div className="flex-1 bg-stone-900 rounded-lg px-3 py-1.5 text-xs text-stone-500 font-mono flex items-center gap-2">
          <span className="text-amber-500/80">🔒</span>
          sellio.app/c/tu-negocio
        </div>
      </div>
    </div>
  )
}

export function Features(): React.JSX.Element {
  return (
    <section id="features" className="bg-stone-950 py-24 relative overflow-hidden">
      {/* Glow sutil de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-amber-500 text-[13px] font-bold uppercase tracking-[0.18em] mb-3">Funciones</p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="shimmer-gold">Todo lo que necesitás</span>
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Diseñado para negocios reales. Sin complicaciones.
          </p>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Grande: sin app */}
          <Reveal className="sm:col-span-2" delay={0}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><Globe className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">Sin app nativa</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Tus clientes solo necesitan su navegador. Escanean el QR y su tarjeta ya está lista —
                sin descargas, sin registros eternos, sin fricción.
              </p>
              <BrowserPill />
            </SpotlightCard>
          </Reveal>

          <Reveal delay={100}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><QrCode className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">QR instantáneo</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Tu código listo en 2 minutos. Imprimilo o ponelo en pantalla.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={200}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><Gift className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">Recompensas flexibles</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Café gratis, descuentos, 2x1. Vos definís tu programa.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><ShieldCheck className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">Tus datos son tuyos</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Sin vendor lock-in. Exportá tu base de clientes cuando quieras.
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={100}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><MapPin className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">Hecho para LATAM</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Precios en pesos, soporte en español, pensado para el mercado local.
              </p>
            </SpotlightCard>
          </Reveal>

          {/* Grande: dashboard */}
          <Reveal className="sm:col-span-2" delay={200}>
            <SpotlightCard className={CARD_BASE}>
              <IconBadge><BarChart3 className="w-5 h-5" strokeWidth={1.8} /></IconBadge>
              <h3 className="font-bold text-stone-100 text-lg mb-2">Dashboard en tiempo real</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Ves cuántos clientes tenés, cuántos sellos se dieron hoy y cuántos premios se canjearon.
              </p>
              <MiniChart />
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
