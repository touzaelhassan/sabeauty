import {
  SALON_DISPLAY_NAME,
  SALON_GOOGLE_MAPS_DEFAULT_EMBED_SRC,
  SALON_GOOGLE_MAPS_OPEN_URL,
  SALON_MAPS_EMBED_QUERY,
} from '../data/location'

function resolveGoogleMapsEmbedSrc(): string {
  const customSrc = import.meta.env.VITE_GOOGLE_MAPS_EMBED_IFRAME_SRC?.trim()
  if (customSrc) return customSrc

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim()
  if (apiKey) {
    const q = encodeURIComponent(SALON_MAPS_EMBED_QUERY)
    return `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(apiKey)}&q=${q}&zoom=16&language=fr&maptype=roadmap`
  }

  return SALON_GOOGLE_MAPS_DEFAULT_EMBED_SRC
}

export default function LocationMap() {
  const embedSrc = resolveGoogleMapsEmbedSrc()

  return (
    <div className="mt-10">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-stone-950 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
        <iframe
          title={`Carte — localisation de ${SALON_DISPLAY_NAME} à Rabat`}
          src={embedSrc}
          className="aspect-[16/10] min-h-[260px] w-full border-0 sm:min-h-[320px] lg:aspect-[21/9] lg:min-h-[340px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a
          href={SALON_GOOGLE_MAPS_OPEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 z-10 rounded-full border border-[var(--color-gold)]/45 bg-[#0a100d]/85 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)] shadow-lg backdrop-blur-sm transition hover:bg-[#0a100d]/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:text-[0.65rem]"
        >
          Ouvrir la fiche
        </a>
      </div>
      <p className="mt-2.5 text-center text-[0.62rem] leading-relaxed text-stone-500">
        Repère exact du salon&nbsp;: bouton{' '}
        <span className="text-stone-400">«&nbsp;Ouvrir la fiche&nbsp;»</span> sur la carte ou lien itinéraire. Données&nbsp;carte&nbsp;©&nbsp;Google —{' '}
        <a
          href="https://www.google.com/intl/fr/help/terms_maps/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-400 underline decoration-stone-600/70 underline-offset-2 transition hover:text-stone-300 hover:decoration-stone-500"
        >
          conditions
        </a>
        .
      </p>
    </div>
  )
}
