import { z } from 'zod'

import {
  compareIsoDay,
  defaultRecommendedServiceId,
  isoDate,
  minBookingDateInput,
  SERVICES,
  startOfLocalToday,
} from '../data/booking'

const ids = SERVICES.map((s) => s.id) as readonly string[]
const idsSchema = z.string().min(1, 'Choisissez une prestation').refine(
  (val) => ids.includes(val),
  { message: 'Choisissez une prestation' },
)

const isoDayRegex = /^\d{4}-\d{2}-\d{2}$/

const phoneRegex = /^[+0-9][0-9\s().-]{7,}$/

const fullNameField = z
  .string()
  .trim()
  .min(2, 'Merci d’indiquer votre nom complet')
  .max(120, 'Merci de raccourcir votre nom')

const phoneField = z
  .string()
  .trim()
  .min(8, 'Merci d’indiquer un numéro valide')
  .max(28, 'Merci de vérifier votre numéro')
  .regex(phoneRegex, 'Merci d’indiquer un numéro valide')

const dateField = z
  .string()
  .min(1, 'Choisissez une date')
  .regex(isoDayRegex, 'Date invalide')
  .refine((d) => compareIsoDay(d, startOfLocalToday()), {
    message: 'Choisissez une date à venir',
  })

/** Étapes avant soumission finale (évite erreurs croisées type téléphone vide à l’étape 1) */
export const stepSchemas = [
  z.object({
    serviceId: idsSchema,
  }),
  z.object({
    date: dateField,
    time: z.string().min(1, 'Choisissez un créneau'),
  }),
  z.object({
    fullName: fullNameField,
    phone: phoneField,
  }),
] as const

export const bookingSchema = z.object({
  serviceId: idsSchema,
  date: dateField,
  time: z.string().min(1, 'Choisissez un créneau'),
  fullName: fullNameField,
  phone: phoneField,
})

export type BookingFormValues = z.infer<typeof bookingSchema>

export const stepFieldGroups: Record<number, readonly (keyof BookingFormValues)[]> = {
  0: ['serviceId'],
  1: ['date', 'time'],
  2: ['fullName', 'phone'],
}

export const defaultBookingValues: BookingFormValues = {
  serviceId: defaultRecommendedServiceId(),
  date: minBookingDateInput(),
  time: '',
  fullName: '',
  phone: '',
}

export function todayIso() {
  return isoDate(new Date())
}
