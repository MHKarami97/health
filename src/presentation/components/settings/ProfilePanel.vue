<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES, type ProfileRole, type Sex } from '@domain/health/Profile'
import PageCard from '@presentation/components/shared/PageCard.vue'
import { useAction } from '@presentation/composables/useAction'

var store = useAppStore()
var action = useAction()
var newName = ref('')
var newRole = ref<ProfileRole>('adult')

var roles = Object.keys(PROFILE_ROLES) as ProfileRole[]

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
    <label class="field">نام<input :value="store.current.profile.name" maxlength="30" @change="store.updateProfile({ name: ($event.target as HTMLInputElement).value.trim() || store.current.profile.name })" /></label>
    <div class="grid grid-cols-2 gap-3">
      <label class="field">نقش پروفایل
        <select :value="store.current.profile.role" @change="store.updateProfile({ role: ($event.target as HTMLSelectElement).value as ProfileRole })">
          <option v-for="role in roles" :key="role" :value="role">{{ PROFILE_ROLES[role] }}</option>
        </select>
      </label>
      <label class="field">جنسیت (برای تقویم چکاپ)
        <select :value="store.current.profile.sex" @change="store.updateProfile({ sex: ($event.target as HTMLSelectElement).value as Sex })">
          <option value="unspecified">نامشخص</option><option value="male">مرد</option><option value="female">زن</option>
        </select>
      </label>
      <label class="field sm:col-span-2">سال تولد (میلادی)
        <input type="number" min="1900" max="2100" inputmode="numeric" :value="store.current.profile.birthYear ?? ''" @change="store.updateProfile({ birthYear: Number(($event.target as HTMLInputElement).value) || null })" />
      </label>
    </div>
    <form class="grid gap-2 sm:grid-cols-[1fr_auto_auto]" @submit.prevent="addProfile">
      <input v-model="newName" placeholder="نام پروفایل جدید (مثلاً مادرم یا فرزندم)" maxlength="30" />
      <select v-model="newRole" aria-label="نقش پروفایل جدید">
        <option v-for="role in roles" :key="role" :value="role">{{ PROFILE_ROLES[role] }}</option>
      </select>
      <button type="submit" class="btn-soft shrink-0">افزودن</button>
    </form>
    <button v-if="store.profiles.length > 1" type="button" class="btn-danger" @click="removeCurrent">حذف این پروفایل</button>
  </PageCard>
</template>
