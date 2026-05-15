export type Service = {
  id: string
  name: string
  description: string
  durationMin: number
  featured?: boolean
}

export const SERVICES: Service[] = [
  {
    id: 'manucure-russe',
    name: 'Manucure russe & soin',
    description: 'Prep cuticules, mise en beauté mains soignées, finition parfaite.',
    durationMin: 60,
    featured: true,
  },
  {
    id: 'biab-russe',
    name: 'BIAB russe — renforcement',
    description:
      'Builder natural, apex contrôlé, tenue solide tout en légereté quotidienne.',
    durationMin: 90,
  },
  {
    id: 'pose-gel-sculptee',
    name: 'Pose gel sculptée',
    description:
      'Forme almond ou coffin, résultat élégant et durable pour vos créations.',
    durationMin: 120,
  },
  {
    id: 'french-design',
    name: 'French & nail art précision',
    description:
      'Smile ligne nette micro-détail ou ornements minimalistes très raffinés.',
    durationMin: 90,
  },
  {
    id: 'extensions-cils',
    name: 'Extensions de cils',
    description:
      'Volume ou longueur sur mesure, pose précise et retouches pour un regard ouvert et naturel.',
    durationMin: 90,
  },
  {
    id: 'browlift',
    name: 'Browlift',
    description:
      'Rehaussement et mise en forme des sourcils pour un regard structuré et harmonieux.',
    durationMin: 45,
  },
  {
    id: 'pmu',
    name: 'PMU — maquillage permanent',
    description:
      'Sourcils, lèvres ou regard : consultation et prestation sur rendez-vous.',
    durationMin: 120,
  },
  {
    id: 'entretien-remplissage',
    name: 'Entretien gel & remplissage',
    description:
      'Maintien de votre pose sculptée ou renforcée : repousse bien intégrée, apex équilibré, brillance retrouvée.',
    durationMin: 75,
  },
]

/** Prestation marquée `featured` (badge Recommandé / Populaire), sinon la première liste. */
export function defaultRecommendedServiceId(): string {
  const featured = SERVICES.find((s) => s.featured)
  return featured?.id ?? SERVICES[0]?.id ?? ''
}

function pad2(n: number) {
  return n.toString().padStart(2, '0')
}

/** Début / fin inclus (ex.: 09:30 → 09, 30) */
export function minutesFromHM(hours: number, minutes: number) {
  return hours * 60 + minutes
}

/**
 * Places de 09:00 à 19:30 par pas `stepMin` pour ce jour locale.
 * Masque tout créneau commençant dans moins de 45&nbsp;minutes.
 */
export function generateDailySlots(isoDay: string, stepMin = 30): string[] {
  const slots: string[] = []
  const open = minutesFromHM(9, 0)
  const close = minutesFromHM(19, 30)
  let t = open
  while (t <= close) {
    const h = Math.floor(t / 60)
    const m = t % 60
    slots.push(`${pad2(h)}:${pad2(m)}`)
    t += stepMin
  }
  return slots.filter((slot) => {
    const mins = hmToMinutes(slot)
    const slotDt = combineDateMinutes(isoDay, mins)
    return slotDt.getTime() >= Date.now() + 45 * 60 * 1000
  })
}

export function hmToMinutes(hm: string) {
  const [hStr, mStr] = hm.split(':')
  return parseInt(hStr, 10) * 60 + parseInt(mStr, 10)
}

export function combineDateMinutes(isoDay: string, minutesFromMidnight: number): Date {
  const [yy, mm, dd] = isoDay.split('-').map(Number)
  const ms = mm - 1
  const dt = new Date(yy, ms, dd, 0, 0, 0, 0)
  dt.setHours(0, 0, 0, 0)
  dt.setMinutes(minutesFromMidnight)
  return dt
}

export function isoDate(d: Date): string {
  const y = d.getFullYear()
  const mo = pad2(d.getMonth() + 1)
  const dy = pad2(d.getDate())
  return `${y}-${mo}-${dy}`
}

export function startOfLocalToday(): Date {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return now
}

export function compareIsoDay(isoDay: string, baseline: Date) {
  return isoDay >= isoDate(baseline)
}

/** Min date for native date input (`max` peut être élargie plus tard) */
export function minBookingDateInput(): string {
  return isoDate(startOfLocalToday())
}

export function maxBookingDateInput(monthsAhead = 3): string {
  const d = new Date()
  d.setMonth(d.getMonth() + monthsAhead)
  return isoDate(d)
}
