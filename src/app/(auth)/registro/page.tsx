import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { RegisterForm } from './register-form'

export default async function RegisterPage() {
  const t = await getTranslations('auth')

  return (
    <div className="w-full max-w-sm animate-fade-up">
      <div className="mb-8">
        {/* Mobile logo — only visible when left panel is hidden */}
        <Link href="/" className="md:hidden flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-xl bg-sellio-primary flex items-center justify-center">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-bold text-sellio-ink">Sellio</span>
        </Link>

        <h2 className="text-2xl font-bold text-sellio-ink">{t('registerTitle')}</h2>
        <p className="text-sellio-muted text-sm mt-1">
          {t('registerSubtitle')}
        </p>
      </div>

      <RegisterForm />

      <p className="text-center text-sm text-sellio-muted mt-6">
        {t('haveAccount')}{' '}
        <Link href="/login" className="text-sellio-primary font-semibold hover:text-sellio-primary-hover">
          {t('loginLink')}
        </Link>
      </p>
    </div>
  )
}
