<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { DateOnly, persianDate } from '@domain/valueObjects/DateOnly'
import { MEASUREMENT_UNITS } from '@domain/health/Medical'
import PageCard from '@presentation/components/shared/PageCard.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'

var store = useAppStore()

var medicationSlots = computed(() =>
  store.current.medications.flatMap((item) =>
    item.times.map((time) => ({
      id: item.id,
      name: item.name,
      dose: item.dose,
      kind: item.kind,
      time,
      taken: (item.taken[store.todayKey] ?? []).includes(time),
    })),
  ),
)

var upcomingAppointments = computed(() =>
  store.current.appointments
    .filter((item) => item.date >= store.todayKey)
    .slice()
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .slice(0, 3)
    .map((item) => ({
      ...item,
      days: DateOnly.parse(item.date).diffInDays(DateOnly.parse(store.todayKey)),
    })),
)

var upcomingVaccines = computed(() =>
  store.current.vaccines
    .filter((item) => item.nextDate && item.nextDate >= store.todayKey)
    .slice()
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))
    .slice(0, 3),
)

var checkupAlerts = computed(() => {
  if (store.current.profile.role !== 'elderly') return []
  return store.checkupViews.filter((item) => item.status === 'overdue' || item.status === 'soon' || item.status === 'never')
})

var latestGrowth = computed(() => {
  if (store.current.profile.role !== 'child') return []
  var types = ['weight', 'height'] as const
  return types
    .map((type) => {
      var records = store.current.measurements
        .filter((item) => item.type === type)
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
      var latest = records[records.length - 1]
      return latest ? { type, value: latest.value, date: latest.date, unit: latest.unit || MEASUREMENT_UNITS[type] } : null
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
})
</script>

<template>
  <PageCard :title="`امروز ${store.current.profile.name}`">
    <div class="flex flex-col gap-2">
      <h3 class="inline-flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="pill" class="size-4 text-teal-600 dark:text-teal-300" />
        داروهای امروز
      </h3>
      <p v-if="!medicationSlots.length" class="muted">دارویی برای امروز ثبت نشده است.</p>
      <ul v-else class="flex flex-col gap-2">
        <li v-for="slot in medicationSlots" :key="`${slot.id}-${slot.time}`" class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <span class="flex min-w-0 items-center gap-2 text-sm">
            <AppIcon :name="slot.kind === 'drug' ? 'pill' : 'leaf'" class="size-5 shrink-0 text-teal-600 dark:text-teal-300" />
            <span class="min-w-0">
              <b class="block truncate">{{ slot.name }}</b>
              <span class="muted">
                <span v-if="slot.dose">{{ slot.dose }} · </span>
                <span dir="ltr">{{ slot.time }}</span>
              </span>
            </span>
          </span>
          <button
            type="button"
            class="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition active:scale-95"
            :class="slot.taken ? 'bg-teal-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700'"
            :aria-pressed="slot.taken"
            :aria-label="`${slot.taken ? 'لغو مصرف' : 'ثبت مصرف'} ${slot.name} ساعت ${slot.time}`"
            @click="store.toggleMedicationTaken(slot.id, slot.time)"
          >
            <AppIcon :name="slot.taken ? 'check-circle' : 'clock'" class="size-4" />
            {{ slot.taken ? 'مصرف شد' : 'ثبت مصرف' }}
          </button>
        </li>
      </ul>
    </div>

    <div v-if="latestGrowth.length" class="flex flex-col gap-2">
      <h3 class="inline-flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="chart" class="size-4 text-teal-600 dark:text-teal-300" />
        آخرین اندازه‌گیری رشد
      </h3>
      <div class="grid grid-cols-2 gap-2">
        <div v-for="item in latestGrowth" :key="item.type" class="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
          <p class="muted">{{ item.type === 'weight' ? 'وزن' : 'قد' }}</p>
          <p class="font-semibold"><span dir="ltr">{{ item.value }}</span> {{ item.unit }}</p>
          <p class="muted">{{ persianDate(item.date) }}</p>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="inline-flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="calendar" class="size-4 text-teal-600 dark:text-teal-300" />
        نوبت‌های پیش‌رو
      </h3>
      <p v-if="!upcomingAppointments.length" class="muted">نوبت پزشکی ثبت نشده است.</p>
      <ul v-else class="flex flex-col gap-2">
        <li v-for="item in upcomingAppointments" :key="item.id" class="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
          <b>{{ item.title }}</b>
          <p class="muted">
            {{ persianDate(item.date) }} · <span dir="ltr">{{ item.time }}</span>
            <span v-if="item.days === 0"> · امروز</span>
            <span v-else> · {{ item.days }} روز دیگر</span>
          </p>
        </li>
      </ul>
    </div>

    <div v-if="upcomingVaccines.length" class="flex flex-col gap-2">
      <h3 class="inline-flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="syringe" class="size-4 text-teal-600 dark:text-teal-300" />
        واکسن‌های پیش‌رو
      </h3>
      <ul class="flex flex-col gap-2">
        <li v-for="item in upcomingVaccines" :key="item.id" class="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
          <b>{{ item.name }}</b>
          <p class="muted">نوبت بعدی: {{ persianDate(item.nextDate) }}</p>
        </li>
      </ul>
    </div>

    <div v-if="store.current.profile.role === 'elderly'" class="flex flex-col gap-2">
      <h3 class="inline-flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="medical" class="size-4 text-teal-600 dark:text-teal-300" />
        پیگیری چکاپ‌ها
      </h3>
      <p v-if="!checkupAlerts.length" class="muted">چکاپی نیاز به پیگیری ندارد.</p>
      <ul v-else class="flex flex-col gap-2">
        <li v-for="item in checkupAlerts" :key="item.definition.id" class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
          <span>{{ item.definition.title }}</span>
          <span class="shrink-0 rounded-full px-2.5 py-1 text-[11px]" :class="item.status === 'overdue' || item.status === 'never'
            ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'">
            {{ item.status === 'never' ? 'ثبت نشده' : item.status === 'overdue' ? 'گذشته از موعد' : 'نزدیک موعد' }}
          </span>
        </li>
      </ul>
    </div>

    <p class="muted">برای ثبت دارو، نوبت، پرونده و اندازه‌گیری از تب‌های بالا استفاده کنید.</p>
  </PageCard>
</template>
