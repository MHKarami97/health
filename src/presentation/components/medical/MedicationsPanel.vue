<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import PageCard from '@presentation/components/shared/PageCard.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import SelectMenu, { type SelectOption } from '@presentation/components/shared/SelectMenu.vue'
import { useAction } from '@presentation/composables/useAction'

var store = useAppStore()
var action = useAction()
var form = reactive({ name: '', dose: '', kind: 'drug' as 'drug' | 'vitamin' })
var kindOptions: SelectOption[] = [
  { value: 'drug', label: 'دارو', icon: 'pill' },
  { value: 'vitamin', label: 'ویتامین', icon: 'leaf' },
]
var times = ref<string[]>(['08:00'])
var newTime = ref('12:00')

function addTime(): void {
  if (!newTime.value || times.value.includes(newTime.value)) return
  times.value = [...times.value, newTime.value].sort()
}

function removeTime(time: string): void {
  times.value = times.value.filter((item) => item !== time)
}

async function add(): Promise<void> {
  var ok = await action.run(() => store.addMedication(form.name, form.dose, form.kind, times.value), 'اضافه شد')
  if (ok) {
    Object.assign(form, { name: '', dose: '' })
    times.value = ['08:00']
  }
}

function isTaken(medicationId: string, time: string): boolean {
  var item = store.current.medications.find((medication) => medication.id === medicationId)
  return (item?.taken[store.todayKey] ?? []).includes(time)
}
</script>

<template>
  <PageCard title="دارو و ویتامین">
    <ul class="flex flex-col gap-2">
      <li v-if="!store.current.medications.length" class="muted">هنوز دارویی ثبت نشده است.</li>
      <li v-for="item in store.current.medications" :key="item.id" class="flex flex-col gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
        <div class="flex items-center justify-between gap-2">
          <span class="flex min-w-0 items-center gap-2 text-sm">
            <AppIcon :name="item.kind === 'drug' ? 'pill' : 'leaf'" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
            <span class="truncate">{{ item.name }} <span class="muted">{{ item.dose }}</span></span>
          </span>
          <button type="button" class="inline-flex shrink-0 items-center gap-1 text-xs text-rose-500" :aria-label="`حذف ${item.name}`" @click="store.removeMedication(item.id)">
            <AppIcon name="trash" class="size-3.5" />
            حذف
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="time in item.times"
            :key="time"
            type="button"
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition active:scale-95"
            :class="isTaken(item.id, time)
              ? 'bg-teal-600 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600'"
            :aria-pressed="isTaken(item.id, time)"
            :aria-label="`${item.name} ساعت ${time}: ${isTaken(item.id, time) ? 'مصرف شده' : 'ثبت مصرف'}`"
            @click="store.toggleMedicationTaken(item.id, time)"
          >
            <AppIcon :name="isTaken(item.id, time) ? 'check-circle' : 'clock'" class="size-3.5" />
            <span dir="ltr">{{ time }}</span>
          </button>
        </div>
      </li>
    </ul>

    <form class="grid gap-2 sm:grid-cols-4" @submit.prevent="add">
      <input v-model="form.name" placeholder="نام" class="sm:col-span-2" />
      <input v-model="form.dose" placeholder="مقدار (مثلاً ۵۰۰ میلی‌گرم)" />
      <SelectMenu :model-value="form.kind" :options="kindOptions" label="نوع" @update:model-value="form.kind = $event as 'drug' | 'vitamin'" />
      <div class="flex flex-col gap-2 rounded-xl bg-slate-50 p-3 sm:col-span-4 dark:bg-slate-800/60">
        <span class="text-xs text-slate-500 dark:text-slate-400">ساعت‌های مصرف (برای چند دوز در روز، ساعت‌ها را اضافه کنید)</span>
        <div class="flex flex-wrap gap-2">
          <span v-for="time in times" :key="time" class="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1.5 text-xs text-white">
            <span dir="ltr">{{ time }}</span>
            <button type="button" class="rounded-full p-0.5 hover:bg-white/20" :aria-label="`حذف ساعت ${time}`" @click="removeTime(time)">
              <AppIcon name="close" class="size-3" />
            </button>
          </span>
        </div>
        <div class="grid grid-cols-[1fr_auto] gap-2">
          <input v-model="newTime" type="time" aria-label="ساعت مصرف جدید" />
          <button type="button" class="btn-soft inline-flex items-center gap-1.5 py-2" @click="addTime">
            <AppIcon name="plus" class="size-4" />
            افزودن ساعت
          </button>
        </div>
      </div>
      <button type="submit" class="btn-primary sm:col-span-4">افزودن دارو</button>
    </form>
    <p class="muted">برای دریافت یادآور، در تنظیمات «یادآورها» را روشن کنید. یادآورها فقط وقتی برنامه باز است کار می‌کنند.</p>
  </PageCard>
</template>
