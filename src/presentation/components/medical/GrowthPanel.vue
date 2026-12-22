<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { MEASUREMENT_LABELS, MEASUREMENT_UNITS } from '@domain/health/Medical'
import { persianDate } from '@domain/valueObjects/DateOnly'
import PageCard from '@presentation/components/shared/PageCard.vue'
import TrendChart, { type TrendSeries } from '@presentation/components/shared/TrendChart.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import { useAction } from '@presentation/composables/useAction'

var store = useAppStore()
var action = useAction()
var weight = ref<number | null>(null)
var height = ref<number | null>(null)

function recordsOf(type: 'weight' | 'height') {
  return store.current.measurements
    .filter((item) => item.type === type)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
}

var weightRecords = computed(() => recordsOf('weight').slice(-14))
var heightRecords = computed(() => recordsOf('height').slice(-14))

var weightSeries = computed<TrendSeries[]>(() => [
  { name: MEASUREMENT_LABELS.weight, color: '#0d9488', values: weightRecords.value.map((item) => item.value) },
])
var heightSeries = computed<TrendSeries[]>(() => [
  { name: MEASUREMENT_LABELS.height, color: '#0284c7', values: heightRecords.value.map((item) => item.value) },
])

var recent = computed(() =>
  [...recordsOf('weight'), ...recordsOf('height')]
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10),
)

async function addValue(type: 'weight' | 'height'): Promise<void> {
  var value = type === 'weight' ? weight.value : height.value
  var ok = await action.run(() => {
    if (value === null || !Number.isFinite(value) || value <= 0) throw new Error('مقدار معتبر وارد کنید')
    store.addMeasurement(type, value, null)
  }, `${MEASUREMENT_LABELS[type]} ثبت شد`)
  if (ok) {
    if (type === 'weight') weight.value = null
    else height.value = null
  }
}
</script>

<template>
  <PageCard title="وزن و قد کودک">
    <p class="muted">روند رشد را پیگیری کنید. این نمودار جای ارزیابی پزشک اطفال را نمی‌گیرد؛ برای تفسیر رشد با پزشک مشورت کنید.</p>
    <form class="grid gap-2 sm:grid-cols-2" @submit.prevent="addValue('weight')">
      <label class="field">
        وزن جدید (کیلوگرم)
        <input v-model.number="weight" type="number" step="any" min="0" inputmode="decimal" placeholder="مثلاً 12.5" />
      </label>
      <button type="submit" class="btn-primary inline-flex items-center justify-center gap-2 self-end">
        <AppIcon name="plus" class="size-4" />
        ثبت وزن
      </button>
    </form>
    <form class="grid gap-2 sm:grid-cols-2" @submit.prevent="addValue('height')">
      <label class="field">
        قد جدید (سانتی‌متر)
        <input v-model.number="height" type="number" step="any" min="0" inputmode="decimal" placeholder="مثلاً 86" />
      </label>
      <button type="submit" class="btn-primary inline-flex items-center justify-center gap-2 self-end">
        <AppIcon name="plus" class="size-4" />
        ثبت قد
      </button>
    </form>
  </PageCard>

  <PageCard title="روند وزن">
    <TrendChart :series="weightSeries" :labels="weightRecords.map((item) => persianDate(item.date))" :unit="MEASUREMENT_UNITS.weight" />
  </PageCard>

  <PageCard title="روند قد">
    <TrendChart :series="heightSeries" :labels="heightRecords.map((item) => persianDate(item.date))" :unit="MEASUREMENT_UNITS.height" />
  </PageCard>

  <PageCard v-if="recent.length" title="آخرین اندازه‌گیری‌ها">
    <ul class="flex flex-col gap-2">
      <li v-for="item in recent" :key="item.id" class="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800/60">
        <span>
          {{ persianDate(item.date) }} · {{ item.type === 'height' ? 'قد' : 'وزن' }}:
          <b><span dir="ltr">{{ item.value }}</span> {{ item.unit || MEASUREMENT_UNITS[item.type] }}</b>
        </span>
        <button type="button" class="text-xs text-rose-500" :aria-label="`حذف ${MEASUREMENT_LABELS[item.type]} ${persianDate(item.date)}`" @click="store.removeMeasurement(item.id)">حذف</button>
      </li>
    </ul>
  </PageCard>
</template>
