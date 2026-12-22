<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES, type ProfileRole, type Sex } from '@domain/health/Profile'
import PageCard from '@presentation/components/shared/PageCard.vue'
import SelectMenu, { type SelectOption } from '@presentation/components/shared/SelectMenu.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import { useAction } from '@presentation/composables/useAction'

var store = useAppStore()
var action = useAction()
var newName = ref('')
var newRole = ref<ProfileRole>('adult')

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

function removeCurrent(): void {
  if (!confirm(`پروفایل «${store.current.profile.name}» و همهٔ داده‌هایش حذف شود؟`)) return
  void action.run(() => store.removeProfile(store.current.profile.id), 'پروفایل حذف شد')
}

function addProfile(): void {
  store.addProfile(newName.value, newRole.value)
  newName.value = ''
  newRole.value = 'adult'
}
</script>

<template>
  <PageCard title="پروفایل">
    <p class="muted">هر پروفایل جداگانه روی همین دستگاه ذخیره می‌شود. نقش پروفایل بخش مراقبت (سالمند یا کودک) را فعال می‌کند.</p>

    <label class="field">نام
      <input
        :value="store.current.profile.name"
        maxlength="30"
        @change="store.updateProfile({ name: ($event.target as HTMLInputElement).value.trim() || store.current.profile.name })"
      />
    </label>

    <div class="grid gap-3 sm:grid-cols-2">
      <label class="field">سال تولد (میلادی)
        <input
          type="number"
          min="1900"
          max="2100"
          inputmode="numeric"
          :value="store.current.profile.birthYear ?? ''"
          @change="store.updateProfile({ birthYear: Number(($event.target as HTMLInputElement).value) || null })"
        />
      </label>
      <div class="field">نقش پروفایل
        <SelectMenu
          :model-value="store.current.profile.role"
          :options="roleOptions"
          label="نقش پروفایل"
          @update:model-value="store.updateProfile({ role: $event as ProfileRole })"
        />
      </div>
      <div class="field sm:col-span-2">جنسیت (برای تقویم چکاپ)
        <SelectMenu
          :model-value="store.current.profile.sex"
          :options="sexOptions"
          label="جنسیت"
          @update:model-value="store.updateProfile({ sex: $event as Sex })"
        />
      </div>
    </div>

    <form class="grid gap-2 sm:grid-cols-[1fr_10rem_auto]" @submit.prevent="addProfile">
      <input v-model="newName" placeholder="نام پروفایل جدید (مثلاً مادرم یا فرزندم)" maxlength="30" />
      <SelectMenu
        :model-value="newRole"
        :options="roleOptions"
        label="نقش پروفایل جدید"
        @update:model-value="newRole = $event as ProfileRole"
      />
      <button type="submit" class="btn-primary inline-flex shrink-0 items-center justify-center gap-2">
        <AppIcon name="plus" class="size-4" />
        افزودن
      </button>
    </form>

    <button v-if="store.profiles.length > 1" type="button" class="btn-danger" @click="removeCurrent">حذف این پروفایل</button>
  </PageCard>
</template>
