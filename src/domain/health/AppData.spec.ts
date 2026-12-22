import { describe, expect, it } from 'vitest'
import { createDefaultAppData, createProfileData, mergeAppData, normalizeAppData, type AppData } from './AppData'
import { normalizeMedication } from './Medical'

describe('normalizeMedication', () => {
  it('converts legacy single time and taken dates', () => {
    var result = normalizeMedication({
      id: 'm1',
      name: 'داروی آزمایشی',
      dose: '10',
      kind: 'drug',
      time: '08:00',
      takenDates: ['2026-12-22'],
    })
    expect(result).toEqual({
      id: 'm1',
      name: 'داروی آزمایشی',
      dose: '10',
      kind: 'drug',
      times: ['08:00'],
      taken: { '2026-12-22': ['08:00'] },
    })
  })

  it('sorts unique times and keeps only valid taken slots', () => {
    var result = normalizeMedication({
      id: 'm2',
      name: 'داروی آزمایشی',
      times: ['20:00', '08:00', '20:00'],
      taken: { '2026-12-22': ['08:00', '12:00'], '': ['08:00'] },
    })
    expect(result.times).toEqual(['08:00', '20:00'])
    expect(result.taken).toEqual({ '2026-12-22': ['08:00'] })
  })

  it('falls back to a default time for invalid schedules', () => {
    var result = normalizeMedication({ id: 'm3', name: 'داروی آزمایشی', times: ['bad'] })
    expect(result.times).toEqual(['08:00'])
    expect(result.taken).toEqual({})
    expect(result.kind).toBe('drug')
  })
})

describe('normalizeAppData', () => {
  it('fills role, emergency contacts and medication fields for old data', () => {
    var profile = createProfileData('p1', 'پروفایل قدیمی') as unknown as Record<string, unknown>
    profile.profile = { id: 'p1', name: 'پروفایل قدیمی', sex: 'female', birthYear: 1950 }
    profile.healthFile = { bloodType: 'A+', allergies: '', conditions: '', doctors: [] }
    profile.medications = [{ id: 'm1', name: 'داروی قدیمی', dose: '5', kind: 'vitamin', time: '21:30', takenDates: ['2026-12-20'] }]
    var raw = {
      version: 1,
      activeProfileId: 'p1',
      profiles: { p1: profile },
      shared: {},
    } as unknown as Partial<AppData>

    var data = normalizeAppData(raw)
    var normalized = data.profiles.p1
    expect(normalized.profile.role).toBe('adult')
    expect(normalized.healthFile.emergencyContacts).toEqual([])
    expect(normalized.healthFile.bloodType).toBe('A+')
    expect(normalized.medications).toEqual([
      { id: 'm1', name: 'داروی قدیمی', dose: '5', kind: 'vitamin', times: ['21:30'], taken: { '2026-12-20': ['21:30'] } },
    ])
  })

  it('keeps child role and emergency contacts', () => {
    var base = createDefaultAppData()
    var child = createProfileData('c1', 'کودک آزمایشی', 'child')
    child.healthFile.emergencyContacts.push({ id: 'e1', name: 'مادر', relation: 'مادر', phone: '09120000000' })
    var data = normalizeAppData({ ...base, profiles: { ...base.profiles, c1: child } })
    expect(data.profiles.c1.profile.role).toBe('child')
    expect(data.profiles.c1.healthFile.emergencyContacts).toEqual([
      { id: 'e1', name: 'مادر', relation: 'مادر', phone: '09120000000' },
    ])
  })

  it('treats an unknown role as adult', () => {
    var base = createDefaultAppData()
    var raw = {
      ...base,
      profiles: { me: { ...base.profiles.me, profile: { ...base.profiles.me.profile, role: 'unknown' } } },
    } as unknown as Partial<AppData>
    expect(normalizeAppData(raw).profiles.me.profile.role).toBe('adult')
  })
})

describe('createProfileData', () => {
  it('creates independent health file arrays per profile', () => {
    var first = createProfileData('a', 'اول')
    var second = createProfileData('b', 'دوم')
    first.healthFile.emergencyContacts.push({ id: 'e1', name: 'تست', relation: '', phone: '1' })
    expect(second.healthFile.emergencyContacts).toEqual([])
    expect(first.profile.role).toBe('adult')
  })
})

describe('mergeAppData', () => {
  it('unions medication times and taken slots per date', () => {
    var current = createDefaultAppData()
    current.profiles.me.medications = [
      { id: 'm1', name: 'داروی آزمایشی', dose: '5', kind: 'drug', times: ['08:00'], taken: { '2026-12-22': ['08:00'] } },
    ]
    var incoming = createDefaultAppData()
    incoming.profiles.me.medications = [
      { id: 'm1', name: 'داروی آزمایشی', dose: '10', kind: 'drug', times: ['20:00'], taken: { '2026-12-22': ['20:00'], '2026-12-21': ['20:00'] } },
    ]

    var merged = mergeAppData(current, incoming).profiles.me.medications
    expect(merged).toEqual([
      {
        id: 'm1',
        name: 'داروی آزمایشی',
        dose: '10',
        kind: 'drug',
        times: ['08:00', '20:00'],
        taken: { '2026-12-22': ['08:00', '20:00'], '2026-12-21': ['20:00'] },
      },
    ])
  })

  it('merges emergency contacts, role and legacy medications', () => {
    var current = createDefaultAppData()
    current.profiles.me.profile.role = 'elderly'
    current.profiles.me.healthFile.emergencyContacts = [
      { id: 'e1', name: 'تماس اول', relation: 'دختر', phone: '09120000001' },
    ]
    current.profiles.me.medications = [
      normalizeMedication({ id: 'm1', name: 'داروی آزمایشی', kind: 'drug', time: '08:00', takenDates: ['2026-12-22'] }),
    ]

    var incoming = createDefaultAppData()
    incoming.profiles.me.profile.role = 'adult'
    incoming.profiles.me.healthFile.emergencyContacts = [
      { id: 'e1', name: 'تماس اول', relation: 'دختر', phone: '09120000001' },
      { id: 'e2', name: 'تماس دوم', relation: 'پسر', phone: '09120000002' },
    ]
    incoming.profiles.me.medications = [
      { id: 'm1', name: 'داروی آزمایشی', dose: '', kind: 'drug', times: ['20:00'], taken: { '2026-12-21': ['20:00'] } },
    ]

    var merged = mergeAppData(current, incoming).profiles.me
    expect(merged.profile.role).toBe('adult')
    expect(merged.healthFile.emergencyContacts.map((item) => item.id)).toEqual(['e1', 'e2'])
    expect(merged.medications[0].times).toEqual(['08:00', '20:00'])
    expect(merged.medications[0].taken).toEqual({
      '2026-12-22': ['08:00'],
      '2026-12-21': ['20:00'],
    })
  })
})
