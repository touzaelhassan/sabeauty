/** Données factices pour l’interface admin (aucune API pour l’instant). */

export type ReservationStatus = 'en_attente' | 'confirmee' | 'annulee'

export type MockReservation = {
  id: string
  createdAt: string
  date: string
  time: string
  clientName: string
  phone: string
  serviceLabel: string
  status: ReservationStatus
}

export const MOCK_RESERVATIONS: MockReservation[] = [
  {
    id: 'res-701',
    createdAt: '2026-05-07T09:14:00',
    date: '2026-05-10',
    time: '10:30',
    clientName: 'Imane Benali',
    phone: '+212 661 223 441',
    serviceLabel: 'Pose gel / French',
    status: 'confirmee',
  },
  {
    id: 'res-702',
    createdAt: '2026-05-07T11:02:00',
    date: '2026-05-10',
    time: '14:15',
    clientName: 'Salma Ouazzani',
    phone: '+212 682 914 073',
    serviceLabel: 'Browlift & brow wax',
    status: 'en_attente',
  },
  {
    id: 'res-703',
    createdAt: '2026-05-06T16:41:00',
    date: '2026-05-09',
    time: '11:00',
    clientName: 'Nadia Tazi',
    phone: '+212 650 088 902',
    serviceLabel: 'Remplissage gel',
    status: 'confirmee',
  },
  {
    id: 'res-704',
    createdAt: '2026-05-06T08:55:00',
    date: '2026-05-11',
    time: '16:45',
    clientName: 'Houda Alaoui',
    phone: '+212 661 774 019',
    serviceLabel: 'Pédicure spa',
    status: 'en_attente',
  },
  {
    id: 'res-705',
    createdAt: '2026-05-05T19:20:00',
    date: '2026-05-08',
    time: '10:00',
    clientName: 'Yasmine Idrissi',
    phone: '+212 672 551 884',
    serviceLabel: 'Entretien gel & remplissage',
    status: 'annulee',
  },
]

export function reservationStatusLabel(s: ReservationStatus): string {
  switch (s) {
    case 'en_attente':
      return 'En attente'
    case 'confirmee':
      return 'Confirmée'
    case 'annulee':
      return 'Annulée'
  }
}
