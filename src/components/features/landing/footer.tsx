export function LandingFooter(): React.JSX.Element {
  return (
    <footer className="bg-stone-950 border-t border-amber-500/10 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-[0_4px_12px_-2px_rgb(245_158_11_/_0.4)]">
                <span className="text-stone-950 font-black text-sm">S</span>
              </div>
              <span className="font-bold text-stone-100 text-lg tracking-tight">Sellio</span>
            </div>
            <p className="text-stone-500 text-sm max-w-xs leading-relaxed">
              Fidelización digital para negocios físicos en LATAM.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div>
              <p className="text-stone-300 font-semibold text-sm mb-4">Producto</p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Funciones', href: '#features' },
                  { label: 'Precios', href: '#precios' },
                  { label: 'Cómo funciona', href: '#como-funciona' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-stone-500 text-sm hover:text-amber-400 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-stone-300 font-semibold text-sm mb-4">Legal</p>
              <ul className="space-y-2.5">
                {[
                  { label: 'Términos', href: '/terminos' },
                  { label: 'Privacidad', href: '/privacidad' },
                ].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-stone-500 text-sm hover:text-amber-400 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">© 2026 Sellio · Fidelización digital para LATAM</p>
          <p className="text-stone-600 text-sm">Hecho con ❤️ en Colombia</p>
        </div>
      </div>
    </footer>
  )
}
