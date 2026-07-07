import { Reveal } from './reveal'
import { SpotlightCard } from './spotlight-card'

const FEATURES = [
  {
    icon: '🔌',
    title: 'Sin app nativa',
    desc: 'Tus clientes solo necesitan su navegador. Sin descargas, sin fricciones.',
  },
  {
    icon: '📱',
    title: 'QR instantáneo',
    desc: 'Tu código QR listo en 2 minutos. Imprimilo o ponelo en pantalla.',
  },
  {
    icon: '🏆',
    title: 'Recompensas flexibles',
    desc: 'Café gratis, descuentos, 2x1. Vos definís qué ofrece tu programa.',
  },
  {
    icon: '📊',
    title: 'Dashboard en tiempo real',
    desc: 'Ves cuántos clientes tenés, cuántos sellos se dieron y cuántos canjes.',
  },
  {
    icon: '🔒',
    title: 'Sin vendor lock-in',
    desc: 'Tus datos son tuyos. Exportalos cuando quieras.',
  },
  {
    icon: '🇨🇴',
    title: 'Hecho para LATAM',
    desc: 'Precios en pesos, soporte en español, pensado para el mercado colombiano.',
  },
]

export function Features(): React.JSX.Element {
  return (
    <section id="features" className="bg-stone-950 py-24 relative overflow-hidden">
      {/* Glow sutil de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-3">Funciones</p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="shimmer-gold">Todo lo que necesitás</span>
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Diseñado para negocios reales. Sin complicaciones.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 100}>
              <SpotlightCard className="bg-stone-900 border border-amber-500/10 rounded-2xl p-6 card-hover hover:border-amber-500/25 transition-colors h-full">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-stone-100 text-lg mb-2">{feature.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{feature.desc}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
