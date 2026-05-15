import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import { SALON_ADDRESS_LINE, SALON_BRAND_LINE, SALON_DISPLAY_NAME } from '../data/location'
import FloatingWhatsAppButton from './FloatingWhatsAppButton'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'text-white no-underline decoration-transparent underline-offset-0 outline-offset-4 transition-colors',
    'hover:text-white hover:no-underline',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)] focus-visible:no-underline',
    isActive ? 'font-semibold opacity-100' : 'font-normal opacity-90 hover:opacity-100',
  ].join(' ')

export default function Layout() {
  const { pathname } = useLocation()
  const isBookFlow = pathname === '/book' || pathname === '/thank-you'

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-stone-900 focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--color-gold)]"
      >
        Aller au contenu
      </a>

      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0a100d]/80 backdrop-blur-md">
        <div className="relative mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:py-4">
          {/* Logo à gauche, CTA à droite — au-dessus du calque navigation (desktop) */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-left outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-black/60 font-display text-[0.55rem] font-semibold tracking-[0.05em] text-[var(--color-gold)]"
                aria-hidden
              >
                S&amp;A
              </span>
              <span className="leading-tight">
                <span className="font-display block text-[0.7rem] font-semibold tracking-[0.22em] text-[var(--color-gold)]">
                  {SALON_DISPLAY_NAME.toUpperCase()}
                </span>
                <span className="block text-xs text-stone-400">{SALON_ADDRESS_LINE}</span>
              </span>
            </Link>
            {!isBookFlow && (
              <Link
                to="/book"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-950 shadow-[0_12px_30px_-8px_rgba(201,169,98,0.45)] transition hover:brightness-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:px-5 sm:text-[0.7rem]"
              >
                Réserver
              </Link>
            )}
          </div>

          {/* Liens centrés au milieu du bandeau (desktop) • sous la marque sur mobile */}
          <nav
            aria-label="Navigation principale"
            className="relative z-0 mt-3 flex justify-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3 text-[0.8rem] text-white sm:text-sm md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:top-0 md:z-0 md:mx-auto md:mt-0 md:max-w-6xl md:border-0 md:px-10 md:pt-0 lg:px-14"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-8 md:pointer-events-auto md:flex-nowrap md:gap-x-9">
              <NavLink to="/" end className={navLinkClass}>
                Accueil
              </NavLink>
              <NavLink to="/#ambiance-atelier" className={navLinkClass}>
                Ambiance atelier
              </NavLink>
              <NavLink to="/#prestations" className={navLinkClass}>
                Prestations
              </NavLink>
            </div>
          </nav>
        </div>
      </header>

      <Outlet />

      <FloatingWhatsAppButton />

      <footer className="mt-auto border-t border-white/[0.06] py-10 text-center text-xs text-stone-500">
        <p>
          {SALON_DISPLAY_NAME} — {SALON_BRAND_LINE}. {SALON_ADDRESS_LINE}.
        </p>
      </footer>
    </div>
  )
}
