import { Star } from 'lucide-react'
import { Reveal } from './reveal'

const TESTIMONIALS = [
  {
    quote:
      'Antes regalábamos tarjetas de cartón que todo el mundo perdía. Ahora los clientes vuelven porque ven su progreso en el celular.',
    name: 'Carolina M.',
    business: 'Café de barrio · Medellín',
    initial: 'C',
  },
  {
    quote:
      'Lo configuré un domingo por la noche en 10 minutos. El lunes ya tenía el QR impreso en la caja y clientes registrándose.',
    name: 'Andrés R.',
    business: 'Barbería · Bogotá',
    initial: 'A',
  },
  {
    quote:
      'Mis clientas me preguntaban por la tarjeta de puntos de otra peluquería. Ahora la mía es digital y la de ellas sigue siendo de papel.',
    name: 'Valentina S.',
    business: 'Salón de belleza · Cali',
    initial: 'V',
  },
]

export function Testimonials(): React.JSX.Element {
  return (
    <section className="bg-sellio-bg py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="text-center mb-16">
          <p className="text-sellio-primary text-[13px] font-bold uppercase tracking-[0.18em] mb-3">Testimonios</p>
          <h2 className="text-4xl md:text-5xl font-bold text-sellio-ink mb-4">
            Negocios que ya fidelizan
          </h2>
          <p className="text-sellio-ink-soft text-lg max-w-xl mx-auto">
            Historias reales de comercios que dejaron el cartón atrás.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 130}>
              <figure className="bg-sellio-card rounded-sellio-xl p-7 shadow-sellio-sm border border-sellio-border-soft card-hover h-full flex flex-col">
                {/* Estrellas */}
                <div className="flex gap-1 mb-4" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 text-sellio-primary fill-sellio-primary" aria-hidden />
                  ))}
                </div>

                <blockquote className="text-sellio-ink-soft leading-relaxed mb-6 flex-1">
                  “{t.quote}”
                </blockquote>

                <figcaption className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sellio-primary flex items-center justify-center text-white font-bold text-sm shadow-sellio-primary">
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-sellio-ink font-bold text-sm">{t.name}</p>
                    <p className="text-sellio-muted text-xs">{t.business}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
