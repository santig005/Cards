import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { LocaleSwitcher } from '@/components/features/locale-switcher'

// Superficie de marketing/onboarding (como el landing): paleta violeta fija,
// sin toggle de modo oscuro — mismo criterio que src/app/page.tsx.
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations('auth')

  const features = [
    t('leftPanelFeature1'),
    t('leftPanelFeature2'),
    t('leftPanelFeature3'),
  ]

  return (
    <div className="font-sellio min-h-screen flex flex-col md:flex-row">
      {/* Left panel — desktop only. Única sección oscura, igual que "cómo funciona" en el landing. */}
      <div className="hidden md:flex md:w-[45%] relative overflow-hidden bg-sellio-dark flex-col justify-between p-12">
        {/* Decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-white/8" />
        <div className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full bg-white/5" />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sellio-primary flex items-center justify-center">
            <span className="text-white text-base font-bold">S</span>
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Sellio</span>
        </Link>

        {/* Main copy */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white leading-tight">
              {t('leftPanelHeadline')}<br />{t('leftPanelHeadline2')}
            </h2>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-white/80 text-sm">
                  <div className="w-5 h-5 rounded-full bg-sellio-primary/20 border border-sellio-primary/30 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-sellio-primary" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Testimonial card */}
          <div className="rounded-sellio-xl bg-sellio-primary/10 backdrop-blur-sm border border-sellio-primary/20 p-5 space-y-3">
            <p className="text-white/90 text-sm leading-relaxed">
              {t('testimonialQuote')}
            </p>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-sellio-primary/20 flex items-center justify-center text-white text-xs font-bold shrink-0">
                {t('testimonialName').charAt(0)}
              </div>
              <div>
                <p className="text-white text-xs font-semibold">{t('testimonialName')}</p>
                <p className="text-white/60 text-xs">{t('testimonialBusiness')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="relative z-10">
          <p className="text-white/50 text-xs">{t('copyright')}</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 bg-sellio-bg flex flex-col items-center justify-center p-8 md:p-12 relative">
        <div className="absolute top-4 right-4 flex items-center gap-1.5">
          <LocaleSwitcher variant="light" />
        </div>
        {children}
      </div>
    </div>
  )
}
