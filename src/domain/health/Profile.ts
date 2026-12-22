export type Sex = 'male' | 'female' | 'unspecified'
export type ProfileRole = 'adult' | 'elderly' | 'child'

export var PROFILE_ROLES: Record<ProfileRole, string> = {
  adult: 'بزرگسال',
  elderly: 'سالمند',
  child: 'کودک',
}

export function normalizeProfileRole(value: unknown): ProfileRole {
  return value === 'elderly' || value === 'child' || value === 'adult' ? value : 'adult'
}

export interface Profile {
  id: string
  name: string
  sex: Sex
  birthYear: number | null
  /** Gregorian ISO birth date chosen from a Jalali (شمسی) date picker. */
  birthDate: string | null
  role: ProfileRole
}

export interface Doctor {
  id: string
  name: string
  specialty: string
  phone: string
}

export interface EmergencyContact {
  id: string
  name: string
  relation: string
  phone: string
}

export interface HealthFile {
  bloodType: string
  allergies: string
  conditions: string
  doctors: Doctor[]
  emergencyContacts: EmergencyContact[]
}

export interface ProfileSettings {
  trackBody: boolean
  trackCalories: boolean
  energyTarget: number
  moveReminderMinutes: number
  remindersEnabled: boolean
}

export var DEFAULT_SETTINGS: ProfileSettings = {
  trackBody: false,
  trackCalories: false,
  energyTarget: 2000,
  moveReminderMinutes: 0,
  remindersEnabled: false,
}

export var DEFAULT_HEALTH_FILE: HealthFile = { bloodType: '', allergies: '', conditions: '', doctors: [], emergencyContacts: [] }
