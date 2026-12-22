<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES, type ProfileRole } from '@domain/health/Profile'
import DisclaimerBanner from '@presentation/components/shared/DisclaimerBanner.vue'
import PageCard from '@presentation/components/shared/PageCard.vue'
import TabBar from '@presentation/components/shared/TabBar.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'
import EmergencyCard from '@presentation/components/care/EmergencyCard.vue'
import CareToday from '@presentation/components/care/CareToday.vue'
import MedicationsPanel from '@presentation/components/medical/MedicationsPanel.vue'
import AppointmentsPanel from '@presentation/components/medical/AppointmentsPanel.vue'
import MeasurementsPanel from '@presentation/components/medical/MeasurementsPanel.vue'
import GrowthPanel from '@presentation/components/medical/GrowthPanel.vue'
import HealthFilePanel from '@presentation/components/medical/HealthFilePanel.vue'
import CheckupCalendar from '@presentation/components/medical/CheckupCalendar.vue'
import { useAction } from '@presentation/composables/useAction'

type CareGroup = Extract<ProfileRole, 'elderly' | 'child'>
type CareTab = 'today' | 'meds' | 'visits' | 'measures' | 'file' | 'checkups'

var store = useAppStore()
var action = useAction()
var group = ref<CareGroup>(store.current.profile.role === 'child' ? 'child' : 'elderly')
var tab = ref<CareTab>('today')
var newName = ref('')

var groupTabs: { id: CareGroup; label: string; icon: IconName }[] = [
  { id: 'elderly', label: 'سالمند', icon: 'elder' },
  { id: 'child', label: 'کودک', icon: 'baby' },
]

var activeProfile = computed(() => store.current.profile)
var activeFitsGroup = computed(() => activeProfile.value.role === group.value)
var dependents = computed(() => store.profiles.filter((profile) => profile.role === group.value))
var adultProfile = computed(() => store.profiles.find((profile) => profile.role === 'adult') ?? null)
var groupIcon = computed<IconName>(() => (group.value === 'child' ? 'baby' : 'elder'))

var tabs = computed(() => {
  var list: { id: CareTab; label: string; icon: IconName }[] = [
    { id: 'today', label: 'امروز', icon: 'heart' },
    { id: 'meds', label: 'دارو', icon: 'pill' },
    { id: 'visits', label: 'نوبت و واکسن', icon: 'calendar' },
    { id: 'measures', label: group.value === 'child' ? 'رشد' : 'اندازه‌گیری', icon: 'chart' },
    { id: 'file', label: 'پرونده', icon: 'folder' },
  ]
  if (group.value === 'elderly') list.push({ id: 'checkups', label: 'چکاپ', icon: 'medical' })
  return list
})

watch(
  () => store.current.profile.role,
  (role) => {
    if (role === 'elderly' || role === 'child') group.value = role
    if (role !== 'elderly' && tab.value === 'checkups') tab.value = 'today'
  },
  { immediate: true },
)

function selectGroup(value: CareGroup): void {
  group.value = value
  tab.value = 'today'
}

async function addDependent(): Promise<void> {
  var name = newName.value.trim()
  var role = group.value
  var ok = await action.run(() => {
    if (!name) throw new Error('نام را وارد کنید')
    store.addProfile(name, role)
  }, `پروفایل ${PROFILE_ROLES[role]} ساخته شد`)
  if (ok) {
    newName.value = ''
    tab.value = 'today'
  }
}

function backToAdult(): void {
  if (adultProfile.value) store.setActiveProfile(adultProfile.value.id)
}
</script>

<template>
  <DisclaimerBanner />

  <TabBar :model-value="group" :tabs="groupTabs" @update:model-value="selectGroup" />

  <PageCard title="مراقبت از سالمند و کودک">
    <p class="muted">
      پروفایل سالمند یا کودک جدا از پروفایل خودتان است و همهٔ اطلاعات (دارو، نوبت، پرونده، اندازه‌گیری و واکسن) روی همین دستگاه ذخیره می‌شود.
      اگر مراقب روی دستگاه دیگری است، اطلاعات را روی دستگاه خودش وارد می‌کند؛ بین دستگاه‌ها همگام‌سازی زنده وجود ندارد.
    </p>
  </PageCard>

  <PageCard :title="`پروفایل‌های ${PROFILE_ROLES[group]}`">
    <div v-if="dependents.length" class="flex flex-wrap gap-2">
      <button
        v-for="profile in dependents"
        :key="profile.id"
        type="button"
        class="inline-flex min-h-10 items-center gap-1.5"
        :class="profile.id === store.data.activeProfileId ? 'chip-on' : 'chip-off'"
        :aria-pressed="profile.id === store.data.activeProfileId"
        @click="store.setActiveProfile(profile.id)"
      >
        <AppIcon :name="groupIcon" class="size-4" />
        {{ profile.name }}
      </button>
    </div>
    <p v-else class="muted">
      هنوز پروفایل {{ PROFILE_ROLES[group] }} نساخته‌اید. نام او را وارد کنید تا پروفایلش ساخته شود.
    </p>

    <form class="grid gap-2 sm:grid-cols-[1fr_auto]" @submit.prevent="addDependent">
      <input v-model="newName" :placeholder="`نام ${PROFILE_ROLES[group]}`" :aria-label="`نام ${PROFILE_ROLES[group]}`" />
      <button type="submit" class="btn-primary inline-flex items-center justify-center gap-2">
        <AppIcon name="plus" class="size-4" />
        افزودن {{ PROFILE_ROLES[group] }}
      </button>
    </form>
    <p class="muted">با انتخاب یا ساختن هر پروفایل، همان پروفایل فعال می‌شود تا اطلاعاتش را ثبت یا ویرایش کنید.</p>
  </PageCard>

  <template v-if="activeFitsGroup">
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-teal-50 p-3 text-sm ring-1 ring-teal-100 dark:bg-teal-500/10 dark:ring-teal-500/20">
      <span class="inline-flex items-center gap-2">
        <AppIcon :name="groupIcon" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
        <span>
          در حال مشاهده و ویرایش: <b>{{ activeProfile.name }}</b>
          <span class="muted">({{ PROFILE_ROLES[activeProfile.role] }})</span>
        </span>
      </span>
      <button
        v-if="adultProfile"
        type="button"
        class="btn-soft inline-flex items-center gap-1.5 !py-1.5 text-xs"
        @click="backToAdult"
      >
        <AppIcon name="undo" class="size-3.5" />
        بازگشت به پروفایل خودم
      </button>
    </div>

    <TabBar v-model="tab" :tabs="tabs" />

    <template v-if="tab === 'today'">
      <EmergencyCard />
      <CareToday />
    </template>
    <MedicationsPanel v-else-if="tab === 'meds'" />
    <AppointmentsPanel v-else-if="tab === 'visits'" />
    <GrowthPanel v-else-if="tab === 'measures' && group === 'child'" />
    <MeasurementsPanel v-else-if="tab === 'measures'" />
    <HealthFilePanel v-else-if="tab === 'file'" />
    <CheckupCalendar v-else-if="tab === 'checkups' && group === 'elderly'" />
  </template>

  <PageCard v-else title="پروفایل انتخاب‌شده در این بخش نیست">
    <p class="muted">
      الان پروفایل «{{ activeProfile.name }}» فعال است. برای ثبت اطلاعات {{ PROFILE_ROLES[group] }}، یکی از پروفایل‌های بالا را انتخاب کنید یا پروفایل جدید بسازید.
    </p>
    <button
      v-if="dependents.length"
      type="button"
      class="btn-primary inline-flex items-center justify-center gap-2"
      @click="store.setActiveProfile(dependents[0].id)"
    >
      <AppIcon :name="groupIcon" class="size-4" />
      انتخاب {{ dependents[0].name }}
    </button>
  </PageCard>
</template>
