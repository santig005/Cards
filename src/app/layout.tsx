import type { Metadata, Viewport } from 'next'
import { Geist, IBM_Plex_Sans } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'
import './globals.css'

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
})

// Solo se usa en el landing (clase `font-sellio`) — el resto de la app sigue con Geist.
const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sellio — Fidelización digital',
  description: 'Reemplazá las tarjetas físicas de sellos con una experiencia 100% digital.',
  appleWebApp: {
    capable: true,
    title: 'Sellio',
    statusBarStyle: 'black-translucent',
  },
}

// Next 15+: themeColor va en el export `viewport`, no en `metadata`.
// Color de marca actualizado a ámbar (antes era un morado heredado).
export const viewport: Viewport = {
  themeColor: '#f59e0b',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale()

  return (
    <html lang={locale} className={`${geist.variable} ${plexSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Anti-FOUC: fija .dark antes del primer paint, según cookie o preferencia del SO */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var c=document.cookie.match(/sellio-theme=([^;]+)/);var s=c?c[1]:'';var d=s==='dark'||(s===''&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  )
}
