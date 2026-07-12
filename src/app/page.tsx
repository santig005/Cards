import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { LandingNavbar } from '@/components/features/landing/navbar'
import { Hero } from '@/components/features/landing/hero'
import { Marquee } from '@/components/features/landing/marquee'
import { HowItWorks } from '@/components/features/landing/how-it-works'
import { Features } from '@/components/features/landing/features'
import { Testimonials } from '@/components/features/landing/testimonials'
import { Pricing } from '@/components/features/landing/pricing'
import { FinalCta } from '@/components/features/landing/final-cta'
import { LandingFooter } from '@/components/features/landing/footer'

export default async function RootPage(): Promise<React.JSX.Element> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) redirect('/dashboard')

  return (
    <div className="font-sellio bg-sellio-bg text-sellio-ink">
      <LandingNavbar />
      <Hero />
      <Marquee />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Pricing />
      <FinalCta />
      <LandingFooter />
    </div>
  )
}
