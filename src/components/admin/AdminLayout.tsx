import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const adminNavLink =
  ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm outline-offset-4 transition-colors no-underline hover:no-underline',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
    isActive
      ? 'bg-[var(--color-gold)]/15 font-semibold text-[var(--color-gold)]'
      : 'text-stone-300 hover:bg-white/[0.04] hover:text-stone-100',
  ].join(' ')

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-svh bg-[#0a100d] text-stone-200">
      <a
        href="#admin-contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-stone-900 focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--color-gold)]"
      >
        Aller au contenu administration
      </a>

      {mobileOpen ? (
        <button
          type="button"
          aria-label="Fermer le menu"
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 flex w-[min(17.5rem,88vw)] flex-col border-r border-white/[0.06] bg-[#0f1612] shadow-xl transition-transform duration-300 md:static md:w-56 md:translate-x-0 md:shadow-none',
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        ].join(' ')}
        aria-label="Navigation administration"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.06] px-4 md:h-16">
          <Link
            to="/admin/dahsboadr"
            className="flex min-w-0 items-center gap-2 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/50 bg-black/50 text-[0.55rem] font-semibold tracking-[0.15em] text-[var(--color-gold)]"
              aria-hidden
            >
              AD
            </span>
            <span className="min-w-0 font-display text-sm font-semibold tracking-wide text-stone-100">
              Admin
            </span>
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-stone-400 hover:bg-white/[0.06] hover:text-stone-200 md:hidden"
            aria-label="Fermer la barre latérale"
            onClick={() => setMobileOpen(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeWidth="2.2" d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          <NavLink to="/admin/dahsboadr" className={adminNavLink} onClick={() => setMobileOpen(false)} end>
            <span aria-hidden className="text-[var(--color-gold)]/70">
              ◆
            </span>
            Tableau de bord
          </NavLink>
          <NavLink to="/admin/reservations" className={adminNavLink} onClick={() => setMobileOpen(false)}>
            <span aria-hidden className="text-[var(--color-gold)]/70">
              ◆
            </span>
            Réservations
          </NavLink>
        </nav>

        <div className="border-t border-white/[0.06] p-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium uppercase tracking-widest text-stone-500 no-underline outline-offset-4 transition-colors hover:bg-white/[0.04] hover:text-stone-300 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
            onClick={() => setMobileOpen(false)}
          >
            ← Site public
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-white/[0.06] bg-[#0a100d]/90 px-4 backdrop-blur-md md:h-16 md:px-6">
          <button
            type="button"
            className="rounded-md p-2 text-stone-400 hover:bg-white/[0.06] hover:text-[var(--color-gold)] md:hidden"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeWidth="2.2" d="M4 8h16M4 16h16" />
            </svg>
          </button>
          <h1 className="font-display text-base font-semibold text-stone-100 sm:text-lg">Administration</h1>
          <span className="ml-auto rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-gold)]/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-[var(--color-gold)]">
            Mode démo · sans connexion
          </span>
        </header>

        <main id="admin-contenu" className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
