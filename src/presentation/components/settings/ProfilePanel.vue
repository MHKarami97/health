<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES, type Profile, type ProfileRole, type Sex } from '@domain/health/Profile'
import PageCard from '@presentation/components/shared/PageCard.vue'
import SelectMenu, { type SelectOption } from '@presentation/components/shared/SelectMenu.vue'
import PersianDatePicker from '@presentation/components/shared/PersianDatePicker.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'
import { useAction } from '@presentation/composables/useAction'

var store = useAppStore()
var action = useAction()
var newName = ref('')
var newRole = ref<ProfileRole | ''>('')
var newSex = ref<Sex>('unspecified')
var newBirthDate = ref('')

var roleOptions: SelectOption[] = (Object.keys(PROFILE_ROLES) as ProfileRole[]).map((role) => ({
  value: role,
  label: PROFILE_ROLES[role],
  icon: role === 'elderly' ? 'elder' : role === 'child' ? 'baby' : 'user',
  hint: role === 'elderly' ? 'بخش مراقبت سالمند و چکاپ‌ها' : role === 'child' ? 'بخش مراقبت کودک و نمودار رشد' : 'همهٔ بخش‌های معمول برنامه',
}))

var sexOptions: SelectOption[] = [
  { value: 'unspecified', label: 'نامشخص', icon: 'info' },
  { value: 'male', label: 'مرد', icon: 'user' },
  { value: 'female', label: 'زن', icon: 'user' },
]

function roleIcon(role: ProfileRole): IconName {
  return role === 'elderly' ? 'elder' : role === 'child' ? 'baby' : 'user'
}

function yearOf(iso: string): number | null {
  return iso ? Number(iso.slice(0, 4)) : null
}

function setBirthDate(id: string, iso: string): void {
  store.updateProfileById(id, { birthDate: iso || null, birthYear: yearOf(iso) })
}

function removeProfile(profile: Profile): void {
  if (!confirm(`پروفایل «${profile.name}» و همهٔ داده‌هایش حذف شود؟`)) return
  void action.run(() => store.removeProfile(profile.id), 'پروفایل حذف شد')
}

async function addProfile(): Promise<void> {
  var name = newName.value.trim()
  var role = newRole.value
  var sex = newSex.value
  var birthDate = newBirthDate.value
  var ok = await action.run(() => {
    if (!name) throw new Error('نام پروفایل را وارد کنید')
    if (!role) throw new Error('نقش پروفایل را انتخاب کنید')
    store.addProfile(name, role)
    store.updateProfile({ sex, birthDate: birthDate || null, birthYear: yearOf(birthDate) })
  }, 'پروفایل اضافه شد')
  if (ok) {
    newName.value = ''
    newRole.value = ''
    newSex.value = 'unspecified'
    newBirthDate.value = ''
  }
}
</script>

<template>
  <PageCard title="پروفایل‌ها">
    <p class="muted">هر پروفایل جداگانه روی همین دستگاه ذخیره می‌شود. نقش پروفایل بخش مراقبت (سالمند یا کودک) را فعال می‌کند. برای ویرایش هر پروفایل، فیلدهای همان کارت را تغییر دهید.</p>

    <ul class="flex flex-col gap-3">
      <li
        v-for="profile in store.profiles"
        :key="profile.id"
        class="flex flex-col gap-3 rounded-2xl bg-slate-50 p-3 ring-1 dark:bg-slate-800/60"
        :class="profile.id === store.data.activeProfileId ? 'ring-teal-300 dark:ring-teal-500/40' : 'ring-slate-200 dark:ring-slate-700'"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <AppIcon :name="roleIcon(profile.role)" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
            <span class="truncate">{{ profile.name }}</span>
            <span v-if="profile.id === store.data.activeProfileId" class="shrink-0 rounded-full bg-teal-600 px-2 py-0.5 text-[10px] text-white">فعال</span>
          </span>
          <span class="flex shrink-0 items-center gap-2">
            <button
              v-if="profile.id !== store.data.activeProfileId"
              type="button"
              class="chip-off"
              @click="store.setActiveProfile(profile.id)"
            >فعال شود</button>
            <button
              v-if="store.profiles.length > 1"
              type="button"
              class="text-xs text-rose-500"
              :aria-label="`حذف ${profile.name}`"
              @click="removeProfile(profile)"
            >حذف</button>
          </span>
        </div>

        <label class="field">نام
          <input
            :value="profile.name"
            maxlength="30"
            @change="store.updateProfileById(profile.id, { name: ($event.target as HTMLInputElement).value.trim() || profile.name })"
          />
        </label>

        <div class="grid gap-3 sm:grid-cols-2">
          <div class="field">تاریخ تولد (شمسی)
            <PersianDatePicker
              :model-value="profile.birthDate ?? ''"
              label="تاریخ تولد"
              @update:model-value="setBirthDate(profile.id, $event)"
            />
          </div>
          <div class="field">نقش پروفایل
            <SelectMenu
              :model-value="profile.role"
              :options="roleOptions"
              label="نقش پروفایل"
              @update:model-value="store.updateProfileById(profile.id, { role: $event as ProfileRole })"
            />
          </div>
          <div class="field sm:col-span-2">جنسیت (برای تقویم چکاپ)
            <SelectMenu
              :model-value="profile.sex"
              :options="sexOptions"
              label="جنسیت"
              @update:model-value="store.updateProfileById(profile.id, { sex: $event as Sex })"
            />
          </div>
        </div>
      </li>
    </ul>

    <form class="flex flex-col gap-3 rounded-2xl border border-dashed border-slate-300 p-3 dark:border-slate-700" @submit.prevent="addProfile">
      <p class="flex items-center gap-2 text-sm font-semibold">
        <AppIcon name="plus" class="size-4 text-teal-600 dark:text-teal-300" />
        افزودن پروفایل جدید
      </p>
      <input v-model="newName" placeholder="نام (مثلاً مادرم یا فرزندم)" maxlength="30" />
      <div class="grid gap-2 sm:grid-cols-2">
        <div class="field">نقش پروفایل
          <SelectMenu
            :model-value="newRole"
            :options="roleOptions"
            label="نقش پروفایل جدید"
            @update:model-value="newRole = $event as ProfileRole"
          />
        </div>
        <div class="field">جنسیت
          <SelectMenu
            :model-value="newSex"
            :options="sexOptions"
            label="جنسیت"
            @update:model-value="newSex = $event as Sex"
          />
        </div>
        <div class="field sm:col-span-2">تاریخ تولد (شمسی)
          <PersianDatePicker
            :model-value="newBirthDate"
            label="تاریخ تولد"
            @update:model-value="newBirthDate = $event"
          />
        </div>
      </div>
      <button type="submit" class="btn-primary inline-flex items-center justify-center gap-2">
        <AppIcon name="plus" class="size-4" />
        افزودن
      </button>
    </form>
  </PageCard>
</template>
