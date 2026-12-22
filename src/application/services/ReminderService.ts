import { DateOnly } from '@domain/valueObjects/DateOnly'
import { BrowserNotifier } from '@infrastructure/notifications/BrowserNotifier'
import { useAppStore } from '@application/stores/appStore'
import { useToastStore } from '@application/stores/toastStore'

type AppStore = ReturnType<typeof useAppStore>
type ToastStore = ReturnType<typeof useToastStore>

var TICK_MS = 20_000
var DAY_REMINDER_TIME = '09:00'
var QUIET_START_HOUR = 22
var QUIET_END_HOUR = 8

/** In-app reminders. They fire only while the app is open; true background push needs a push server. */
export class ReminderService {
  private timer: ReturnType<typeof setInterval> | null = null
  private readonly fired = new Set<string>()
  private readonly lastMoveAt: Record<string, number> = {}

  constructor(
    private readonly store: AppStore,
    private readonly toast: ToastStore,
    private readonly notifier: BrowserNotifier = new BrowserNotifier(),
  ) {}

  start(): void {
    if (this.timer) return
    this.timer = setInterval(() => void this.tick(), TICK_MS)
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
  }

  private async emit(key: string, title: string, body: string): Promise<void> {
    var uniqueKey = `${this.store.todayKey}|${key}`
    if (this.fired.has(uniqueKey)) return
    this.fired.add(uniqueKey)
    this.toast.show(`${title}: ${body}`, 6000)
    await this.notifier.notify(title, body)
  }

  private async tick(): Promise<void> {
    this.store.refreshToday()
    var now = new Date()
    var time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    var today = DateOnly.parse(this.store.todayKey)
    var tomorrow = today.addDays(1).value
    var activeId = this.store.current.profile.id
    var profiles = Object.values(this.store.data.profiles)
    var showName = profiles.length > 1
    var hour = now.getHours()
    var isQuiet = hour >= QUIET_START_HOUR || hour < QUIET_END_HOUR

    for (var profile of profiles) {
      if (!profile.settings.remindersEnabled) continue
      var profileId = profile.profile.id
      var titleFor = (title: string): string => (showName ? `${title} – ${profile.profile.name}` : title)

      for (var medication of profile.medications) {
        var takenToday = medication.taken[today.value] ?? []
        for (var slot of medication.times) {
          if (slot === time && !takenToday.includes(slot)) {
            await this.emit(
              `med-${profileId}-${medication.id}-${slot}`,
              titleFor('یادآور دارو'),
              `${medication.name} ${medication.dose}`.trim(),
            )
          }
        }
      }

      for (var appointment of profile.appointments) {
        var atTime = appointment.date === today.value && appointment.time === time
        var dayBefore = appointment.date === tomorrow && time === DAY_REMINDER_TIME
        if (atTime) await this.emit(`appt-${profileId}-${appointment.id}-now`, titleFor('نوبت امروز'), appointment.title)
        if (dayBefore) await this.emit(`appt-${profileId}-${appointment.id}-before`, titleFor('نوبت فردا'), appointment.title)
      }

      for (var vaccine of profile.vaccines) {
        if (time !== DAY_REMINDER_TIME) continue
        if (vaccine.nextDate === today.value) await this.emit(`vac-${profileId}-${vaccine.id}-today`, titleFor('یادآور واکسن'), `امروز: ${vaccine.name}`)
        if (vaccine.nextDate === tomorrow) await this.emit(`vac-${profileId}-${vaccine.id}-before`, titleFor('یادآور واکسن'), `فردا: ${vaccine.name}`)
      }

      var interval = profile.settings.moveReminderMinutes
      if (interval > 0 && !isQuiet) {
        var lastMove = this.lastMoveAt[profileId]
        if (lastMove === undefined) {
          this.lastMoveAt[profileId] = Date.now()
        } else if (Date.now() - lastMove >= interval * 60_000) {
          this.lastMoveAt[profileId] = Date.now()
          await this.emit(`move-${profileId}-${Date.now()}`, titleFor('بلند شو و حرکت کن'), 'چند دقیقه راه برو یا حرکات کششی انجام بده.')
        }
      }
    }

    if (this.store.current.settings.remindersEnabled) {
      for (var habit of this.store.visibleHabits) {
        var done = (habit.completions[activeId] ?? []).includes(today.value)
        if (habit.reminderTime === time && !done) await this.emit(`habit-${activeId}-${habit.id}`, 'یادآور عادت', habit.title)
      }
    }
  }
}
