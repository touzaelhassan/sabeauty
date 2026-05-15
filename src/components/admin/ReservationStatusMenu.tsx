import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'

import {
  reservationStatusLabel,
  type ReservationStatus,
} from '../../data/adminMockReservations'

const STATUSES: ReservationStatus[] = ['en_attente', 'confirmee', 'annulee']

function statusChipClass(status: ReservationStatus): string {
  switch (status) {
    case 'en_attente':
      return 'border-amber-500/40 bg-amber-500/12 text-amber-200'
    case 'confirmee':
      return 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
    case 'annulee':
      return 'border-red-500/35 bg-red-500/10 text-red-200'
  }
}

function optionAccentClass(s: ReservationStatus): string {
  switch (s) {
    case 'en_attente':
      return 'hover:bg-amber-500/12 focus-visible:bg-amber-500/12'
    case 'confirmee':
      return 'hover:bg-emerald-500/12 focus-visible:bg-emerald-500/12'
    case 'annulee':
      return 'hover:bg-red-500/12 focus-visible:bg-red-500/12'
  }
}

export default function ReservationStatusMenu({
  value,
  onChange,
  ariaLabel,
}: {
  value: ReservationStatus
  onChange: (next: ReservationStatus) => void
  ariaLabel: string
}) {
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(0)

  const [panelBox, setPanelBox] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 176,
  })

  const updatePanelBox = useCallback(() => {
    const el = buttonRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const w = Math.max(r.width, 176)
    const margin = 8
    const left = Math.min(Math.max(r.left, margin), window.innerWidth - w - margin)
    const estimateH = STATUSES.length * 40 + 16
    let top = r.bottom + 6
    if (top + estimateH > window.innerHeight - margin) {
      top = Math.max(r.top - estimateH - 6, margin)
    }
    setPanelBox({ top, left, width: w })
  }, [])

  useLayoutEffect(() => {
    if (!open) return
    updatePanelBox()
    const id = window.requestAnimationFrame(() => updatePanelBox())
    return () => window.cancelAnimationFrame(id)
  }, [open, updatePanelBox])

  useEffect(() => {
    if (!open) return
    window.addEventListener('resize', updatePanelBox)
    window.addEventListener('scroll', updatePanelBox, true)
    return () => {
      window.removeEventListener('resize', updatePanelBox)
      window.removeEventListener('scroll', updatePanelBox, true)
    }
  }, [open, updatePanelBox])

  useEffect(() => {
    if (!open) return
    const doc = (e: MouseEvent) => {
      const t = e.target as Node
      if (
        rootRef.current?.contains(t) ||
        panelRef.current?.contains(t)
      ) {
        return
      }
      setOpen(false)
    }
    document.addEventListener('mousedown', doc)
    return () => document.removeEventListener('mousedown', doc)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      const ae = document.activeElement
      const focusInThisWidget =
        buttonRef.current === ae || Boolean(panelRef.current?.contains(ae))
      if (!focusInThisWidget) return

      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        buttonRef.current?.focus()
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setHighlight((i) => (i + 1) % STATUSES.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setHighlight((i) => (i + STATUSES.length - 1) % STATUSES.length)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const openMenu = () => {
    const idx = STATUSES.indexOf(value)
    setHighlight(idx >= 0 ? idx : 0)
    setOpen(true)
  }

  const selectStatus = (s: ReservationStatus) => {
    onChange(s)
    setOpen(false)
    buttonRef.current?.focus()
  }

  const onButtonKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
      return
    }
    if ((e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') && !open) {
      e.preventDefault()
      openMenu()
    }
  }

  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => {
      const hi = STATUSES[highlight]
      panelRef.current?.querySelector<HTMLButtonElement>(`[data-status="${hi}"]`)?.focus()
    })
    return () => cancelAnimationFrame(id)
  }, [open, highlight])

  return (
    <div ref={rootRef} className="relative inline-block min-w-[11rem] max-w-[14rem]">
      <button
        ref={buttonRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onButtonKeyDown}
        className={[
          'relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border py-1.5 pl-3 pr-8 text-[0.65rem] font-semibold uppercase tracking-wide outline-offset-2 transition-[filter,box-shadow]',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
          statusChipClass(value),
        ].join(' ')}
      >
        <span className="min-w-0 truncate">{reservationStatusLabel(value)}</span>
        <span
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[0.5rem] text-stone-500"
          aria-hidden
        >
          ▼
        </span>
      </button>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            id={menuId}
            role="listbox"
            aria-label={ariaLabel}
            style={{
              position: 'fixed',
              top: panelBox.top,
              left: panelBox.left,
              width: panelBox.width,
              zIndex: 80,
            }}
            className="rounded-xl border border-white/[0.12] bg-stone-950 p-1 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] ring-1 ring-[var(--color-gold)]/20"
          >
            {STATUSES.map((s) => {
              const selected = s === value
              return (
                <button
                  key={s}
                  type="button"
                  role="option"
                  data-status={s}
                  aria-selected={selected}
                  tabIndex={-1}
                  onClick={() => selectStatus(s)}
                  className={[
                    'flex w-full items-center rounded-lg px-3 py-2 text-left text-[0.65rem] font-semibold uppercase tracking-wide outline-offset-2 transition-colors',
                    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
                    selected
                      ? 'bg-[var(--color-gold)]/15 text-[var(--color-gold)] ring-1 ring-[var(--color-gold)]/35'
                      : ['text-stone-100', optionAccentClass(s)].join(' '),
                  ].join(' ')}
                >
                  {reservationStatusLabel(s)}
                </button>
              )
            })}
          </div>,
          document.body,
        )}
    </div>
  )
}
