export function LandingFooter(): React.JSX.Element {
  return (
    <footer className="bg-sellio-bg-soft border-t border-sellio-border-soft py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-sellio-primary flex items-center justify-center shadow-sellio-primary">
                <span className="text-white font-black text-sm">S</span>
              </div>
              <span className="font-bold text-sellio-ink text-lg tracking-tight">Sellio</span>
            </div>
            <p className="text-sellio-muted text-sm max-w-xs leading-relaxed">
              Fidelización digital para negocios físicos en LATAM.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div>
              <p className="text-sellio-ink-soft font-semibold text-sm mb-4">Producto</p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Funciones', href: '#features' },
                  { label: 'Precios', href: '#precios' },
                  { label: 'Cómo funciona', href: '#como-funciona' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sellio-muted text-sm hover:text-sellio-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sellio-ink-soft font-semibold text-sm mb-4">Legal</p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Términos', href: '/terminos' },
                  { label: 'Privacidad', href: '/privacidad' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sellio-muted text-sm hover:text-sellio-primary transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="border-t border-sellio-border-soft pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sellio-muted text-sm">© 2026 Sellio · Fidelización digital para LATAM</p>
          <p className="text-sellio-muted-light text-sm">Hecho con ❤️ en Colombia</p>
        </div>
      </div>
    </footer>
  )
}
