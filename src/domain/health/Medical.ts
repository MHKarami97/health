export type MeasurementType = 'blood-pressure' | 'weight' | 'height' | 'waist' | 'blood-sugar' | 'cholesterol' | 'other'

export interface Measurement {
  id: string
  date: string
  type: MeasurementType
  value: number
  secondary: number | null
  label: string
  unit: string
}

export var MEASUREMENT_LABELS: Record<MeasurementType, string> = {
  'blood-pressure': 'فشار خون',
  weight: 'وزن',
  height: 'قد',
  waist: 'دور کمر',
  'blood-sugar': 'قند خون',
  cholesterol: 'کلسترول',
  other: 'آزمایش دیگر',
}

export var MEASUREMENT_UNITS: Record<MeasurementType, string> = {
  'blood-pressure': 'mmHg',
  weight: 'kg',
  height: 'cm',
  waist: 'cm',
  'blood-sugar': 'mg/dL',
  cholesterol: 'mg/dL',
  other: '',
}

export var BODY_TYPES: MeasurementType[] = ['weight', 'height', 'waist']

export interface Medication {
  id: string
  name: string
  dose: string
  kind: 'drug' | 'vitamin'
  times: string[]
  /** Taken dose times per ISO date, e.g. { '2026-12-22': ['08:00'] } */
  taken: Record<string, string[]>
}

type LegacyMedication = Partial<Medication> & { time?: unknown; takenDates?: unknown }

/** Converts old single-time medications and sanitizes dose schedules. */
export function normalizeMedication(raw: LegacyMedication): Medication {
  var rawTimes: unknown = raw.times
  var times = Array.isArray(rawTimes)
    ? rawTimes.filter((item): item is string => typeof item === 'string' && /^\d{2}:\d{2}$/.test(item))
    : []
  if (times.length === 0 && typeof raw.time === 'string' && /^\d{2}:\d{2}$/.test(raw.time)) {
    times = [raw.time]
  }
  if (times.length === 0) times = ['08:00']
  times = Array.from(new Set(times)).sort()

  var taken: Record<string, string[]> = {}
  if (raw.taken && typeof raw.taken === 'object' && !Array.isArray(raw.taken)) {
    Object.entries(raw.taken).forEach(([date, slots]) => {
      if (!date || !Array.isArray(slots)) return
      var valid = times.filter((slot) => slots.includes(slot))
      if (valid.length) taken[date] = valid
    })
  }
  if (Array.isArray(raw.takenDates)) {
    raw.takenDates.forEach((date) => {
      if (typeof date !== 'string' || !date) return
      taken[date] = times.slice()
    })
  }

  return {
    id: typeof raw.id === 'string' ? raw.id : '',
    name: typeof raw.name === 'string' ? raw.name : '',
    dose: typeof raw.dose === 'string' ? raw.dose : '',
    kind: raw.kind === 'vitamin' ? 'vitamin' : 'drug',
    times,
    taken,
  }
}

export type AppointmentKind = 'doctor' | 'dentist' | 'lab' | 'other'

export interface Appointment {
  id: string
  title: string
  kind: AppointmentKind
  date: string
  time: string
  note: string
}

export var APPOINTMENT_LABELS: Record<AppointmentKind, string> = {
  doctor: 'پزشک',
  dentist: 'دندان‌پزشک',
  lab: 'آزمایشگاه',
  other: 'سایر',
}

export interface Vaccine {
  id: string
  name: string
  lastDate: string
  nextDate: string
}
