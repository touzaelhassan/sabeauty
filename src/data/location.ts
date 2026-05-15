/** Nom affiché du salon (réseaux, WhatsApp, en-tête). */
export const SALON_DISPLAY_NAME = 'S&A beauty'

/** Sous-titre marque (logo, pied de page). */
export const SALON_BRAND_LINE = 'Russian Lounge · Salon de beauté'

/** Profil Instagram officiel. */
export const SALON_INSTAGRAM_URL = 'https://www.instagram.com/sabeauty.rabat/'

/** Adresse affichée sur le site (texte libre). */
export const SALON_ADDRESS_LINE = 'Agdal, Rabat'

/**
 * Numéro WhatsApp du salon (indicatif pays inclus).
 * La variable d’environnement `VITE_WHATSAPP_PHONE` écrase cette constante si elle est définie.
 */
export const SALON_WHATSAPP_PHONE = '+212 612 045 244'

/**
 * Requête passée à l’API Maps Embed (place) — adresse ou nom du lieu.
 * À ajuster si le repère sur la carte diffère.
 */
export const SALON_MAPS_EMBED_QUERY = 'S&A beauty Agdal Rabat Maroc'

/** Centre de la carte « sans config » — quartier Agdal, Rabat. */
export const SALON_MAP_CENTER = { lat: 34.0036, lon: -6.8493 } as const

/**
 * Carte Google intégrée sans clé ni .env — repère sur le quartier Agdal.
 * Pour une fiche lieu exacte, préférez Partager → Intégrer (`VITE_GOOGLE_MAPS_EMBED_IFRAME_SRC`)
 * ou Maps Embed API (`VITE_GOOGLE_MAPS_API_KEY`).
 */
export const SALON_GOOGLE_MAPS_DEFAULT_EMBED_SRC =
  `https://maps.google.com/maps?q=${SALON_MAP_CENTER.lat}%2C${SALON_MAP_CENTER.lon}&z=16&hl=fr&output=embed` as const

/** Lien Google Maps (recherche lieu / itinéraire). */
export const SALON_GOOGLE_MAPS_OPEN_URL =
  'https://www.google.com/maps/search/?api=1&query=Agdal%2C+Rabat%2C+Maroc'
