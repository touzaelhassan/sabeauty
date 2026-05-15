import { useState } from 'react'

import type { Testimonial } from '../data/testimonials'

type Props = { testimonials: readonly Testimonial[] }

function StarRow({ id }: { id: string }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label="Cinq étoiles sur cinq">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={`${id}-star-${i}`} className="text-[var(--color-gold)]" aria-hidden>
          ★
        </span>
      ))}
    </div>
  )
}

function initialsFromName(name: string): string {
  const parts = name
    .replace(/\./gu, '')
    .split(/\s+/u)
    .filter(Boolean)
  if (parts.length >= 2) {
    const a = parts[0]?.[0]
    const b = parts[1]?.[0]
    return `${a ?? ''}${b ?? ''}`.toUpperCase()
  }
  return (parts[0] ?? '').slice(0, 2).toUpperCase()
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <article className="group relative flex h-full min-h-[11rem] flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] backdrop-blur-sm transition-colors duration-300 sm:min-h-[13rem] sm:p-[1.375rem] sm:hover:border-[var(--color-gold)]/35 sm:hover:bg-white/[0.035]">
      <StarRow id={t.id} />

      <div className="pointer-events-none absolute right-5 top-4 font-display text-4xl leading-none text-[var(--color-gold)]/15 sm:text-[var(--color-gold)]/10">
        &ldquo;
      </div>

      <blockquote className="mt-4 flex-1">
        <p className="text-pretty text-[0.94rem] leading-[1.65] text-stone-200 sm:text-[0.98rem]">{t.quote}</p>
      </blockquote>

      <footer className="relative mt-5 flex shrink-0 items-center gap-3 border-t border-white/[0.06] pt-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/15 text-[0.72rem] font-semibold uppercase tracking-wide text-[var(--color-gold)]"
          aria-hidden
        >
          {initialsFromName(t.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-stone-200 sm:text-xs sm:tracking-[0.16em]">
            {t.name}
          </p>
          <p className="mt-1 text-[0.72rem] text-stone-500 sm:text-[0.75rem]">{t.context}</p>
          {t.highlight && (
            <p className="mt-1.5 truncate text-[0.65rem] font-medium uppercase tracking-widest text-[var(--color-gold)]/90">
              {t.highlight}
            </p>
          )}
        </div>
      </footer>
    </article>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={direction === 'right' ? 'h-5 w-5' : 'h-5 w-5 rotate-180'}
      aria-hidden
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

function CarouselArrowBtn({
  direction,
  onClick,
  label,
}: {
  direction: 'left' | 'right'
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-full border border-[var(--color-gold)]/45 bg-black/65 text-[var(--color-gold)] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition hover:border-[var(--color-gold)] hover:bg-[var(--color-gold)]/15 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:size-12"
    >
      <ChevronIcon direction={direction === 'left' ? 'left' : 'right'} />
    </button>
  )
}

export default function TestimonialsSection({ testimonials }: Props) {
  const total = testimonials.length
  const [slide, setSlide] = useState(0)

  const showControls = total > 1

  const goPrev = () => setSlide((s) => (s - 1 + total) % total)
  const goNext = () => setSlide((s) => (s + 1) % total)

  return (
    <section
      id="temoignages"
      className="scroll-mt-[5.25rem] border-t border-white/[0.06] bg-[linear-gradient(180deg,rgba(10,16,13,0.35)_0%,rgba(12,14,13,0.65)_48%,rgba(10,16,13,0.9)_100%)] px-4 py-16 sm:px-6 lg:py-20"
      aria-labelledby="heading-temoignages"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.42em] text-[var(--color-gold)] sm:text-[0.7rem]">
            Avis • confiance &amp; soin
          </p>
          <h2 id="heading-temoignages" className="mt-3 font-display text-2xl leading-tight text-stone-50 sm:text-3xl">
            Elles en parlent mieux que nous
          </h2>
          <p className="sr-only">
            Synthèses d&apos;avis clients représentées à titre indicatif pour illustrer les retours récurrents au salon
            à Rabat.
          </p>
          <p className="mx-auto mt-3 text-pretty text-sm leading-relaxed text-stone-500 sm:text-base">
            Un avis à la fois — faites défiler avec les flèches ou les puces sous la carte.
          </p>
        </div>

        {/* Mobile : cartes puis rangée flèches ; md+ : [flèche][grille][flèche] */}
        <div className="mx-auto w-full max-w-[54rem]">
          <div className="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,3.25rem)_minmax(0,1fr)_minmax(0,3.25rem)] md:items-start md:gap-x-6 lg:gap-x-8">
            <div
              role="region"
              aria-label="Avis clients"
              className="relative mx-auto w-full max-w-xl overflow-hidden md:order-2 md:col-start-2 md:row-start-1"
              aria-live="polite"
            >
              <ul
                className={[
                  'm-0 flex list-none gap-0 p-0',
                  showControls
                    ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                    : '',
                ].join(' ')}
                style={{
                  width: total > 0 ? `${total * 100}%` : undefined,
                  transform: total > 0 ? `translateX(-${(100 / total) * slide}%)` : undefined,
                }}
              >
                {testimonials.map((t) => (
                  <li
                    key={t.id}
                    className="box-border min-h-0 min-w-0 shrink-0 px-2 sm:px-3"
                    style={{ width: total > 0 ? `${100 / total}%` : undefined }}
                  >
                    <TestimonialCard t={t} />
                  </li>
                ))}
              </ul>
            </div>

            {showControls && (
              <div className="flex shrink-0 items-center justify-center gap-20 md:contents">
                <div className="flex justify-center md:order-1 md:col-start-1 md:row-start-1 md:h-full md:items-center md:ps-1 lg:ps-2">
                  <CarouselArrowBtn direction="left" label="Avis précédent" onClick={goPrev} />
                </div>
                <div className="flex justify-center md:order-3 md:col-start-3 md:row-start-1 md:h-full md:items-center md:pe-1 lg:pe-2">
                  <CarouselArrowBtn direction="right" label="Avis suivant" onClick={goNext} />
                </div>
              </div>
            )}
          </div>

          {showControls && (
            <div className="mt-6 flex justify-center gap-2 pt-1" role="tablist" aria-label="Choisir un avis">
              {Array.from({ length: total }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === slide}
                  aria-label={`Voir l’avis ${i + 1} sur ${total}`}
                  onClick={() => setSlide(i)}
                  className={[
                    'h-2 min-w-2 rounded-full transition-all duration-300',
                    i === slide ? 'w-10 bg-[var(--color-gold)]' : 'bg-stone-600 hover:bg-stone-500',
                  ].join(' ')}
                />
              ))}
            </div>
          )}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-[0.65rem] leading-relaxed text-stone-600 sm:text-xs">
          Les retours présentés ici résument les thèmes qui reviennent le plus dans les compliments au salon — ils ne
          remplacent pas une plateforme d&apos;avis tiers.
        </p>
      </div>
    </section>
  )
}
