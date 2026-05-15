import { Link } from 'react-router-dom'

import { SALON_INSTAGRAM_URL } from '../data/location'

export default function ThankYouPage() {
  return (
    <main
      id="contenu-principal"
      className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6"
    >
      <div className="mx-auto max-w-lg">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-[var(--color-gold)]">
          Demande enregistrée
        </p>
        <h1 className="mt-4 font-display text-3xl text-stone-50 sm:text-4xl">Merci pour votre confiance</h1>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-stone-400 sm:text-base">
          Nous avons bien reçu votre demande de rendez-vous. L&apos;équipe vous recontacte très vite pour
          confirmer le créneau — pensez à garder votre téléphone à portée de main.
        </p>
        <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-8 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-stone-950 shadow-[0_14px_36px_-12px_rgba(201,169,98,0.45)] transition hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
          >
            Retour à l&apos;accueil
          </Link>
          <a
            href={SALON_INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-3 text-sm font-medium text-stone-200 transition hover:border-[var(--color-gold)]/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
          >
            Instagram
          </a>
        </div>
      </div>
    </main>
  )
}
