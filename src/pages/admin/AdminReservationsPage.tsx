import { useMemo, useState } from 'react'

import ReservationStatusMenu from '../../components/admin/ReservationStatusMenu'
import {
  MOCK_RESERVATIONS,
  type MockReservation,
  type ReservationStatus,
} from '../../data/adminMockReservations'

function formatDisplayDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso + 'T12:00:00'))
  } catch {
    return iso
  }
}

function phoneDigitsForWhatsApp(phone: string): string | null {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 8 ? digits : null
}

function whatsappHref(phone: string, message: string): string | null {
  const digits = phoneDigitsForWhatsApp(phone)
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** Officiel: fond vert #25D366 + glyphe blanc — https://brand.whatsapp.com */
function WhatsAppSquareIcon() {
  return (
    <svg
      className="block size-7 shrink-0 sm:size-8"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="32" height="32" rx="7" fill="#25D366" />
      <path
        fill="#fff"
        transform="translate(6 6) scale(0.8333333)"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
      />
    </svg>
  )
}

export default function AdminReservationsPage() {
  const [statusFilter, setStatusFilter] = useState<'tous' | ReservationStatus>('tous')
  const [reservations, setReservations] = useState<MockReservation[]>(() =>
    MOCK_RESERVATIONS.map((r) => ({ ...r })),
  )

  const rows = useMemo(() => {
    if (statusFilter === 'tous') return reservations
    return reservations.filter((r) => r.status === statusFilter)
  }, [statusFilter, reservations])

  function setReservationStatus(id: string, status: ReservationStatus) {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Gestion
          </p>
          <h2 className="mt-2 font-display text-2xl text-stone-50 md:text-3xl">Réservations</h2>
          <p className="mt-2 max-w-xl text-sm text-stone-500">
            Données locales pour préparer la future interface (aucune modification n&apos;est enregistrée).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['tous', 'en_attente', 'confirmee', 'annulee'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={[
                'rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest outline-offset-2 transition-colors',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
                statusFilter === key
                  ? 'bg-[var(--color-gold)]/25 text-[var(--color-gold)] ring-1 ring-[var(--color-gold)]/40'
                  : 'bg-white/[0.04] text-stone-400 hover:bg-white/[0.08] hover:text-stone-200',
              ].join(' ')}
            >
              {key === 'tous'
                ? 'Tous'
                : key === 'en_attente'
                  ? 'En attente'
                  : key === 'confirmee'
                    ? 'Confirmées'
                    : 'Annulées'}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-[0.65rem] font-semibold uppercase tracking-widest text-stone-500">
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  Client
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  Téléphone
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  Prestation
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  Rendez-vous
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  Statut
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 sm:px-5">
                  WhatsApp
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const waChatUrl = whatsappHref(
                  row.phone,
                  `Bonjour ${row.clientName}, concernant la réservation ${row.id} (${formatDisplayDate(row.date)} ${row.time}).`,
                )
                return (
                <tr
                  key={row.id}
                  className="border-b border-white/[0.04] text-stone-300 last:border-b-0 hover:bg-white/[0.02]"
                >
                  <td className="max-w-[10rem] truncate px-4 py-3 font-medium text-stone-100 sm:max-w-[12rem] sm:px-5">
                    {row.clientName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-stone-400 sm:px-5">{row.phone}</td>
                  <td className="max-w-[11rem] px-4 py-3 text-stone-300 sm:max-w-[14rem] sm:px-5">{row.serviceLabel}</td>
                  <td className="px-4 py-3 sm:px-5">
                    <span className="font-medium text-stone-100">{formatDisplayDate(row.date)}</span>
                    <span className="ml-2 text-stone-500">{row.time}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 sm:px-5">
                    <ReservationStatusMenu
                      value={row.status}
                      onChange={(next) => setReservationStatus(row.id, next)}
                      ariaLabel={`Statut, ${row.clientName}`}
                    />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 sm:px-5">
                    {waChatUrl ? (
                      <a
                        href={waChatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Contacter ${row.clientName} sur WhatsApp`}
                        className="inline-flex shrink-0 overflow-hidden rounded-[0.5rem] shadow-[0_4px_14px_-4px_rgba(37,211,102,0.45)] outline-offset-2 transition-[filter,transform] hover:brightness-110 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#25D366]"
                      >
                        <WhatsAppSquareIcon />
                      </a>
                    ) : (
                      <span className="text-xs text-stone-600">—</span>
                    )}
                  </td>
                </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-xs text-stone-600">
        {rows.length} réservation(s) affichée(s) sur {reservations.length} (filtre inclus).
      </p>
    </div>
  )
}
