/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_EMBED_IFRAME_SRC?: string
  readonly VITE_GOOGLE_MAPS_API_KEY?: string
  /** Numéro WhatsApp (avec indicatif, chiffres et séparateurs acceptés), ex. +212 612 345 678 */
  readonly VITE_WHATSAPP_PHONE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
