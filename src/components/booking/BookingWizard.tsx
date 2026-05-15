import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Controller, type FieldPath, useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import {
  defaultRecommendedServiceId,
  generateDailySlots,
  maxBookingDateInput,
  minBookingDateInput,
  SERVICES,
} from '../../data/booking'
import {
  bookingSchema,
  defaultBookingValues,
  stepFieldGroups,
  stepSchemas,
  type BookingFormValues,
} from '../../schemas/bookingForm'

import BookingDatePicker from './BookingDatePicker'

const DRAFT_KEY = 'sabeauty-book-draft'

function loadMergedDraft(): BookingFormValues {
  if (typeof window === 'undefined') return defaultBookingValues
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    if (!raw) return defaultBookingValues
    const merged = { ...defaultBookingValues, ...JSON.parse(raw) } as BookingFormValues
    const validIds = new Set(SERVICES.map((s) => s.id))
    if (!merged.serviceId || !validIds.has(merged.serviceId)) {
      merged.serviceId = defaultRecommendedServiceId()
    }
    return merged
  } catch {
    return defaultBookingValues
  }
}

function pickBookingSubset<K extends keyof BookingFormValues>(
  values: BookingFormValues,
  keys: readonly K[],
): Pick<BookingFormValues, K> {
  const out = {} as Pick<BookingFormValues, K>
  for (const k of keys) out[k] = values[k]
  return out
}

const STEP_TITLES = ['Prestation', 'Créneau', 'Coordonnées']

type ContactFieldKey = 'fullName' | 'phone'

/** Erreurs affichées uniquement après une tentative « Envoyer ma demande » (pas via RHF). */
function messagesForContactIssues(
  issues: readonly { path: PropertyKey[]; message: string }[],
): Partial<Record<ContactFieldKey, string>> {
  const out: Partial<Record<ContactFieldKey, string>> = {}
  for (const issue of issues) {
    const k = issue.path[0]
    if (k === 'fullName' || k === 'phone') out[k] = issue.message
  }
  return out
}

export default function BookingWizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  /** Rempli seulement quand « Envoyer ma demande » a été tenté avec des coordonnées invalides. */
  const [contactFieldErrors, setContactFieldErrors] = useState<
    Partial<Record<ContactFieldKey, string>>
  >({})
  const [finalizePending, setFinalizePending] = useState(false)
  const prevStepRef = useRef(0)

  const mergedDefaults = useMemo(() => loadMergedDraft(), [])

  const form = useForm<BookingFormValues>({
    defaultValues: mergedDefaults,
    mode: 'onSubmit',
  })

  const {
    control,
    getValues,
    setValue,
    clearErrors,
    setError,
    formState: { errors },
  } = form

  const watchedDate = useWatch({ control, name: 'date', defaultValue: mergedDefaults.date })
  const allValues = useWatch({ control }) as BookingFormValues

  useEffect(() => {
    if (!allValues) return
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(allValues))
  }, [allValues])

  const slots = useMemo(() => generateDailySlots(watchedDate), [watchedDate])

  useEffect(() => {
    const t = getValues('time')
    if (t && !slots.includes(t)) {
      setValue('time', '', { shouldValidate: false })
    }
  }, [watchedDate, slots, getValues, setValue])

  useLayoutEffect(() => {
    if (step === 2 && prevStepRef.current !== 2) {
      setContactFieldErrors({})
    }
    prevStepRef.current = step
  }, [step])

  const applyZodIssuesSkipContacts = (
    issues: readonly { path: PropertyKey[]; message: string }[],
  ) => {
    for (const issue of issues) {
      const key = issue.path[0]
      if (key === 'fullName' || key === 'phone') continue
      if (typeof key === 'string') {
        setError(key as FieldPath<BookingFormValues>, { type: 'manual', message: issue.message })
      }
    }
  }

  const goNext = () => {
    const keys = stepFieldGroups[step]
    for (const k of keys) clearErrors(k)

    const values = getValues()
    const subset = pickBookingSubset(values, keys)
    const parsed = stepSchemas[step].safeParse(subset)
    if (!parsed.success) {
      applyZodIssuesSkipContacts(parsed.error.issues)
      return
    }
    if (step === 1) {
      clearErrors(['fullName', 'phone'])
      setContactFieldErrors({})
    }
    setStep((s) => Math.min(s + 1, 2))
  }

  const goBack = () => {
    if (step === 2) {
      clearErrors(['fullName', 'phone'])
      setContactFieldErrors({})
    }
    setStep((s) => Math.max(s - 1, 0))
  }

  const finalizeBooking = async () => {
    if (step !== 2 || finalizePending) return

    clearErrors()
    setContactFieldErrors({})
    const parsed = bookingSchema.safeParse(getValues())
    if (!parsed.success) {
      setContactFieldErrors(messagesForContactIssues(parsed.error.issues))
      applyZodIssuesSkipContacts(parsed.error.issues)
      return
    }

    setFinalizePending(true)
    try {
      await new Promise((r) => setTimeout(r, 420))
      sessionStorage.removeItem(DRAFT_KEY)
      navigate('/thank-you')
    } finally {
      setFinalizePending(false)
    }
  }

  return (
    <div>
      <div className="mb-8 text-center sm:text-left">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-[var(--color-gold)]">
          Réservation
        </p>
        <h1 className="mt-2 font-display text-3xl text-stone-50 sm:text-4xl">Réservez en moins de 2 minutes</h1>
        <p className="mt-3 text-sm text-stone-400">
          Sans engagement — nous vous confirmons par message. Créneau indicatif.
        </p>
      </div>

      <div className="mb-8">
        <ol className="flex items-center justify-between gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-stone-500 sm:gap-4 sm:text-xs">
          {STEP_TITLES.map((label, i) => {
            const active = i === step
            const done = i < step
            return (
              <li key={label} className="flex flex-1 flex-col items-center gap-2 sm:flex-row sm:gap-3">
                <span
                  className={[
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[0.7rem]',
                    done
                      ? 'border-[var(--color-gold)]/60 bg-[var(--color-gold)]/15 text-[var(--color-gold)]'
                      : active
                        ? 'border-[var(--color-gold)] text-[var(--color-gold)]'
                        : 'border-white/10 text-stone-500',
                  ].join(' ')}
                  aria-current={active ? 'step' : undefined}
                >
                  {done ? '✓' : i + 1}
                </span>
                <span className={active || done ? 'text-stone-200' : ''}>{label}</span>
              </li>
            )
          })}
        </ol>
        <p className="sr-only" aria-live="polite">
          Étape {step + 1} sur 3 — {STEP_TITLES[step]}
        </p>
      </div>

      <form
        className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.85)] sm:p-8"
        onSubmit={(event) => {
          event.preventDefault()
        }}
        noValidate
      >
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-display text-xl text-stone-100">Choisissez votre prestation</h2>
            <Controller
              name="serviceId"
              control={control}
              render={({ field }) => (
                <div
                  role="radiogroup"
                  aria-label="Prestation"
                  aria-invalid={errors.serviceId ? true : undefined}
                  aria-describedby={errors.serviceId ? 'service-error' : undefined}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  {SERVICES.map((s) => {
                    const selected = field.value === s.id
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => field.onChange(s.id)}
                        className={[
                          'relative rounded-2xl border p-4 text-left transition outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
                          selected
                            ? 'border-[var(--color-gold)]/70 bg-[var(--color-gold)]/10'
                            : 'border-white/[0.08] bg-black/20 hover:border-white/20',
                        ].join(' ')}
                      >
                        {s.featured && (
                          <span className="mb-2 inline-block rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-widest text-[var(--color-gold)]">
                            Recommandé
                          </span>
                        )}
                        <span className="block font-display text-base text-stone-100">{s.name}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-stone-400">{s.description}</span>
                        <span className="mt-3 block text-[0.65rem] text-stone-500">~{s.durationMin} min</span>
                      </button>
                    )
                  })}
                </div>
              )}
            />
            {errors.serviceId && (
              <p id="service-error" className="text-sm text-rose-400" role="alert">
                {errors.serviceId.message}
              </p>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-display text-xl text-stone-100">Date &amp; heure</h2>
            <p className="text-sm text-stone-500">
              Choisissez un créneau indicatif — validation par l&apos;équipe.
            </p>
            <div>
              <label htmlFor="booking-date" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-stone-400">
                Date
              </label>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <BookingDatePicker
                    id="booking-date"
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    min={minBookingDateInput()}
                    max={maxBookingDateInput()}
                  />
                )}
              />
              {errors.date && (
                <p className="mt-2 text-sm text-rose-400" role="alert">
                  {errors.date.message}
                </p>
              )}
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-stone-400">Créneaux</p>
              {slots.length === 0 ? (
                <p className="text-sm text-stone-500">Aucun créneau disponible ce jour-là. Choisissez une autre date.</p>
              ) : (
                <Controller
                  name="time"
                  control={control}
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Heure">
                      {slots.map((slot) => {
                        const on = field.value === slot
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => field.onChange(slot)}
                            className={[
                              'min-w-[4.25rem] rounded-full border px-3 py-2 text-xs font-medium transition outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]',
                              on
                                ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/15 text-[var(--color-gold)]'
                                : 'border-white/10 bg-black/30 text-stone-300 hover:border-white/25',
                            ].join(' ')}
                          >
                            {slot}
                          </button>
                        )
                      })}
                    </div>
                  )}
                />
              )}
              {errors.time && (
                <p className="mt-2 text-sm text-rose-400" role="alert">
                  {errors.time.message}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-display text-xl text-stone-100">Vos coordonnées</h2>
            <div>
              <label htmlFor="fullName" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-stone-400">
                Nom complet
              </label>
              <input
                id="fullName"
                autoComplete="name"
                aria-invalid={contactFieldErrors.fullName ? true : undefined}
                aria-describedby={contactFieldErrors.fullName ? 'fullName-error' : undefined}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-stone-100 outline-offset-2 placeholder:text-stone-600 focus-visible:border-[var(--color-gold)]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
                placeholder="Prénom Nom"
                {...form.register('fullName')}
              />
              {contactFieldErrors.fullName && (
                <p id="fullName-error" className="mt-2 text-sm text-rose-400" role="alert">
                  {contactFieldErrors.fullName}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-stone-400">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-invalid={contactFieldErrors.phone ? true : undefined}
                aria-describedby={contactFieldErrors.phone ? 'phone-error' : undefined}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-sm text-stone-100 outline-offset-2 placeholder:text-stone-600 focus-visible:border-[var(--color-gold)]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
                placeholder="+212 …"
                {...form.register('phone')}
              />
              {contactFieldErrors.phone && (
                <p id="phone-error" className="mt-2 text-sm text-rose-400" role="alert">
                  {contactFieldErrors.phone}
                </p>
              )}
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                Vos données servent uniquement à vous recontacter pour ce rendez-vous.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-stone-300 transition hover:border-[var(--color-gold)]/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-gold)]"
              >
                Retour
              </button>
            )}
          </div>
          <div className="flex justify-end gap-3">
            {step < 2 ? (
              <button
                type="button"
                onClick={goNext}
                disabled={step === 1 && slots.length === 0}
                className="rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-stone-950 shadow-[0_14px_36px_-12px_rgba(201,169,98,0.45)] transition enabled:hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] disabled:pointer-events-none disabled:opacity-35"
              >
                Continuer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  void finalizeBooking()
                }}
                disabled={finalizePending}
                className="rounded-full bg-gradient-to-br from-[#d4bc6e] to-[#9a7940] px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-stone-950 shadow-[0_14px_36px_-12px_rgba(201,169,98,0.45)] transition enabled:hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] disabled:pointer-events-none disabled:opacity-50"
              >
                {finalizePending ? 'Envoi…' : 'Envoyer ma demande'}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
