import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'

import { isoDate } from '../../data/booking'

const WEEKDAY_LABELS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.']

function padMonthTitle(d: Date): string {
  const s = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(d)
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function formatTriggerDate(isoDay: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDay + 'T12:00:00'))
}

function shiftMonthAnchor(d: Date, delta: number): Date {
  return new Date(d.getFullYear(), d.getMonth() + delta, 1)
}

function monthHasBookableDay(y: number, monthIndex: number, minIso: string, maxIso: string): boolean {
  const lastDay = new Date(y, monthIndex + 1, 0).getDate()
  for (let day = 1; day <= lastDay; day++) {
    const iso = isoDate(new Date(y, monthIndex, day))
    if (iso >= minIso && iso <= maxIso) return true
  }
  return false
}

type BookingDatePickerProps = {
  id: string
  value: string
  onChange: (iso: string) => void
  onBlur: () => void
  min: string
  max: string
}

export default function BookingDatePicker({
  id,
  value,
  onChange,
  onBlur,
  min,
  max,
}: BookingDatePickerProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const dialogId = useId()
  const [open, setOpen] = useState(false)

  const anchorIso = value >= min && value <= max ? value : min
  const anchorMonth = useMemo(() => isoToMonthAnchor(anchorIso), [anchorIso])
  /** Mois affiché quand l’utilisateur navigue ; null = suivre la date choisie / min. */
  const [monthOverride, setMonthOverride] = useState<Date | null>(null)
  const viewMonth = monthOverride ?? anchorMonth

  const closeAndBlur = useCallback(() => {
    setOpen(false)
    setMonthOverride(null)
    onBlur()
  }, [onBlur])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAndBlur()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, closeAndBlur])

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        closeAndBlur()
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open, closeAndBlur])

  const calendarCells = useMemo(() => cellsForMonth(viewMonth, min, max, value), [viewMonth, min, max, value])

  const prevMonthAnchor = shiftMonthAnchor(viewMonth, -1)
  const nextMonthAnchor = shiftMonthAnchor(viewMonth, 1)
  const canPrev = monthHasBookableDay(prevMonthAnchor.getFullYear(), prevMonthAnchor.getMonth(), min, max)
  const canNext = monthHasBookableDay(nextMonthAnchor.getFullYear(), nextMonthAnchor.getMonth(), min, max)

  return (
    <div ref={rootRef} className="relative inline-block w-full max-w-xs">
      <button
        type="button"
        id={id}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={() => {
          if (open) {
            closeAndBlur()
          } else {
            setMonthOverride(null)
            setOpen(true)
          }
        }}
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--color-gold)]/35 bg-black/40 px-3 py-2.5 text-left text-sm text-stone-100 outline-offset-2 transition-colors hover:border-[var(--color-gold)]/55 focus-visible:border-[var(--color-gold)]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
      >
        <span className="min-w-0 truncate">{value ? formatTriggerDate(value) : 'Choisir une date'}</span>
        <CalendarGlyph className="h-5 w-5 shrink-0 text-[var(--color-gold)]/65" aria-hidden />
      </button>

      {open && (
        <div
          id={dialogId}
          role="dialog"
          aria-label="Choisir une date"
          className="absolute left-0 top-full z-50 mt-2 w-[min(100vw-2rem,20rem)] rounded-2xl border border-white/[0.1] bg-stone-950/98 p-3 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-[var(--color-gold)]/15 backdrop-blur-sm"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Mois précédent"
              disabled={!canPrev}
              onClick={() => setMonthOverride((prev) => shiftMonthAnchor(prev ?? anchorMonth, -1))}
              className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-stone-200 transition enabled:hover:border-[var(--color-gold)]/40 enabled:hover:text-white disabled:pointer-events-none disabled:opacity-25"
            >
              ‹
            </button>
            <p className="font-display text-sm text-stone-100">{padMonthTitle(viewMonth)}</p>
            <button
              type="button"
              aria-label="Mois suivant"
              disabled={!canNext}
              onClick={() => setMonthOverride((prev) => shiftMonthAnchor(prev ?? anchorMonth, 1))}
              className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-stone-200 transition enabled:hover:border-[var(--color-gold)]/40 enabled:hover:text-white disabled:pointer-events-none disabled:opacity-25"
            >
              ›
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center text-[0.6rem] font-semibold uppercase tracking-wide text-stone-500">
            {WEEKDAY_LABELS.map((w) => (
              <div key={w} className="py-1">
                {w}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1">
            {calendarCells.map((cell, i) =>
              cell === null ? (
                <span key={`e-${i}`} className="aspect-square" />
              ) : (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.disabled}
                  onClick={() => {
                    if (cell.disabled) return
                    onChange(cell.iso)
                    setOpen(false)
                    setMonthOverride(null)
                    onBlur()
                  }}
                  className={[
                    'flex aspect-square items-center justify-center rounded-lg text-xs font-medium outline-offset-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
                    cell.disabled
                      ? 'cursor-not-allowed text-stone-600 opacity-40'
                      : cell.selected
                        ? 'border border-[var(--color-gold)] bg-[var(--color-gold)]/20 text-[var(--color-gold)]'
                        : cell.today
                          ? 'border border-white/15 bg-white/[0.05] text-stone-100 hover:border-[var(--color-gold)]/35'
                          : 'text-stone-200 hover:bg-white/[0.06]',
                  ].join(' ')}
                >
                  {cell.day}
                </button>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function isoToMonthAnchor(iso: string): Date {
  const [y, m] = iso.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

type DayCell =
  | null
  | {
      iso: string
      day: number
      disabled: boolean
      selected: boolean
      today: boolean
    }

function cellsForMonth(viewMonth: Date, min: string, max: string, value: string): DayCell[] {
  const y = viewMonth.getFullYear()
  const m = viewMonth.getMonth()
  const first = new Date(y, m, 1)
  const startPad = (first.getDay() + 6) % 7
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  const todayIso = isoDate(new Date())

  const cells: DayCell[] = []
  for (let i = 0; i < startPad; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    const iso = isoDate(new Date(y, m, day))
    cells.push({
      iso,
      day,
      disabled: iso < min || iso > max,
      selected: value === iso,
      today: iso === todayIso,
    })
  }
  return cells
}

function CalendarGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path
        d="M8 6V5a1 1 0 011-1h6a1 1 0 011 1v1"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <rect x="4" y="6" width="16" height="15" rx="2" stroke="currentColor" strokeWidth={1.4} />
      <path d="M4 10.5h16M8 3.5v4M16 3.5v4" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
  )
}
