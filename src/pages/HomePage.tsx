import { Link } from 'react-router-dom'

import LocationMap from '../components/LocationMap'
import TestimonialsSection from '../components/TestimonialsSection'
import { SERVICES } from '../data/booking'
import { TESTIMONIALS } from '../data/testimonials'
import {
  SALON_ADDRESS_LINE,
  SALON_DISPLAY_NAME,
  SALON_GOOGLE_MAPS_OPEN_URL,
} from '../data/location'

const AMBIANCE_IMAGES = [
  {
    src: '/ambiance/03-french-fleur.png',
    alt: 'Manucure French sur ongles longs, détails strass et rose sur fond sombre.',
  },
  {
    src: '/ambiance/02-noir-blanc.png',
    alt: 'Gros plan artistique noir et blanc de mains avec manucure almond, éclairage studio.',
  },
  {
    src: '/ambiance/01-milky-white.png',
    alt: 'Mains avec manucure laiteuse brillante, lumière douce sur fond bleu nuit.',
  },
  {
    src: '/ambiance/04-bordeaux-fleur.png',
    alt: 'Ongles almond bordeaux brillants, bague dorée et fleurs délicates en avant-plan.',
  },
  {
    src: '/ambiance/05-nacre-fleurs.png',
    alt: 'Manucure blanc nacré sur fond de fleurs claires et contraste dramatique.',
  },
  {
    src: '/ambiance/06-cat-eye.png',
    alt: 'Effet cat eye bordeaux et rubis sur ongles squoval, ambiance atelier.',
  },
] as const

export default function HomePage() {
  return (
    <main id="contenu-principal">
      {/* Hero */}
      <section className="relative isolate flex min-h-[min(88svh,52rem)] flex-col justify-center overflow-hidden px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          <img
            src="/ambiance/04-bordeaux-fleur.png"
            alt=""
            className="absolute inset-0 block h-full w-full scale-[1.07] object-cover object-[center_32%]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a100d]/88 via-[#0a100d]/55 to-[#0a100d]/92" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_115%_70%_at_50%_18%,transparent_0%,rgba(10,16,13,0.45)_72%,rgba(10,16,13,0.88)_100%)]" />
          <div className="absolute -left-[20%] top-[-20%] h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(circle,var(--color-gold)_0%,transparent_72%)] opacity-[0.07]" />
          <div className="absolute bottom-[-30%] right-[-25%] h-[90vmin] w-[90vmin] rounded-full bg-[radial-gradient(circle,var(--color-gold)_0%,transparent_70%)] opacity-[0.05]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-[var(--color-gold)] sm:text-xs">
            Ongles · Cils · PMU · Rabat
          </p>
          <h1 className="font-display text-balance text-4xl font-semibold leading-[1.12] text-stone-50 sm:text-5xl lg:text-6xl">
            Manucure russe &amp; regard soigné,
            <span className="block text-stone-400">jusqu&apos;au bout des détails.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-stone-400 sm:text-lg">
            Spécialiste en manucure russe, extensions de cils et browlift — {SALON_DISPLAY_NAME} vous accueille
            à {SALON_ADDRESS_LINE} pour des finitions nettes, durables et photographiables.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Link
              to="/book"
              className="inline-flex w-full max-w-xs items-center justify-center rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-stone-950 shadow-[0_18px_40px_-10px_rgba(201,169,98,0.5)] transition hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:w-auto"
            >
              Réserver en ligne
            </Link>
            <p className="max-w-md text-center text-xs text-stone-500">
              Sans engagement — nous confirmons souvent par message.
            </p>
          </div>
        </div>
      </section>

      {/* Galerie ambiance */}
      <section
        id="ambiance-atelier"
        className="border-y border-white/[0.06] bg-black/20 scroll-mt-[5.25rem] px-4 py-16 sm:px-6"
        aria-label="Aperçu du travail"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-2 text-center sm:text-left">
            <h2 className="font-display text-2xl text-stone-50 sm:text-3xl">Ambiance atelier</h2>
            <p className="text-sm text-stone-500">
              Lumière, contraste et finitions — un aperçu de l&apos;univers {SALON_DISPLAY_NAME}.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-5">
            {AMBIANCE_IMAGES.map(({ src, alt }) => (
              <div
                key={src}
                className="group relative isolate aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.07] bg-stone-950"
              >
                <img
                  src={src}
                  alt={alt}
                  className="absolute inset-0 block size-full scale-[1.035] object-cover object-center transition duration-500 ease-out will-change-transform motion-safe:group-hover:scale-[1.06]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.35)_100%)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="prestations" className="scroll-mt-[5.25rem] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl text-stone-50 sm:text-3xl">Prestations phares</h2>
            <p className="mt-2 text-sm text-stone-500">Choisissez à l&apos;étape suivante — tout est personnalisable.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li
                key={s.id}
                className="relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-left transition hover:border-[var(--color-gold)]/40 hover:bg-white/[0.04]"
              >
                {s.featured && (
                  <span className="mb-2 inline-block rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-widest text-[var(--color-gold)]">
                    Populaire
                  </span>
                )}
                <h3 className="font-display text-lg text-stone-100">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{s.description}</p>
                <p className="mt-4 text-xs text-stone-500">Durée indicative ~{s.durationMin}&nbsp;min</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              to="/book"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-gold)]/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)] transition hover:bg-[var(--color-gold)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
            >
              Choisir ma prestation
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection testimonials={TESTIMONIALS} />

      {/* Localisation */}
      <section
        id="nous-trouver"
        className="scroll-mt-[5.25rem] border-t border-white/[0.06] bg-black/25 px-4 py-16 sm:px-6 lg:py-20"
      >
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-2xl text-stone-50 sm:text-3xl">Nous trouver</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-stone-400">
            {SALON_ADDRESS_LINE}. Stationnement &amp; accès faciles pour un moment de soin sans stress.
          </p>
          <a
            href={SALON_GOOGLE_MAPS_OPEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold)] underline decoration-[var(--color-gold)]/35 underline-offset-4 transition hover:decoration-[var(--color-gold)]"
          >
            Itinéraire Google Maps
          </a>
          <LocationMap />
        </div>
      </section>
    </main>
  )
}
