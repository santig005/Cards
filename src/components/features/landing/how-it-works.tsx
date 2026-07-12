import { Reveal } from './reveal'

const STEPS = [
  {
    title: 'Registra tu negocio',
    desc: 'Crea tu cuenta gratis en 2 minutos. Elige tu recompensa y cuántos sellos se necesitan para canjearla.',
    icon: (
      <svg className="w-5 h-5 text-sellio-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A.75.75 0 0114.25 13h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72M6.75 18h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .414.336.75.75.75z" />
      </svg>
    ),
  },
  {
    title: 'Comparte tu QR',
    desc: 'Descarga tu QR único y muéstralo en tu negocio. Tus clientes lo escanean y se registran automáticamente.',
    icon: (
      <svg className="w-5 h-5 text-sellio-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
      </svg>
    ),
  },
  {
    title: 'Tus clientes acumulan',
    desc: 'Cada visita suma un sello digital. Cuando completan la tarjeta, la app les avisa que tienen su premio listo.',
    icon: (
      <svg className="w-5 h-5 text-sellio-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-4.5A.75.75 0 0015.75 13.5h-7.5a.75.75 0 00-.75.75v4.5m9 0H7.5M12 3v2.25m0 0a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" />
      </svg>
    ),
  },
]

export function HowItWorks(): React.JSX.Element {
  return (
    <section id="como-funciona" className="bg-sellio-dark py-24 relative overflow-hidden">
      {/* Aurora violeta tenue — única sección oscura del landing */}
      <div className="aurora-a w-[480px] h-[480px] top-[-20%] left-[10%]" />
      <div className="absolute inset-0 grid-fade" />

      <div className="relative max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-sellio-primary text-[13px] font-bold uppercase tracking-[0.18em] mb-3">Proceso</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Configúralo en 3 pasos</h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            De cero a tu programa de fidelización activo en menos de 5 minutos.
          </p>
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Línea conectora que se dibuja entre los pasos (desktop) */}
          <Reveal className="hidden md:block absolute top-[52px] left-[16%] right-[16%] pointer-events-none">
            <svg className="w-full h-2 overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 8">
              <path
                d="M0 4 H1000"
                stroke="#635bff"
                strokeWidth="2"
                strokeDasharray="8 8"
                className="draw-line"
                fill="none"
                opacity="0.4"
              />
            </svg>
          </Reveal>

          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 130}>
              <div className="relative bg-sellio-dark-card rounded-sellio-xl p-8 border border-white/8 border-l-4 border-l-sellio-primary card-hover h-full">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-10 h-10 rounded-full bg-sellio-primary flex items-center justify-center text-white font-bold text-lg shadow-sellio-primary">
                    {i + 1}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-sellio-primary/10 border border-white/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
