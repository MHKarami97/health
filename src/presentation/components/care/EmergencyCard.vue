<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES } from '@domain/health/Profile'
import PageCard from '@presentation/components/shared/PageCard.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'

var store = useAppStore()
var profile = computed(() => store.current.profile)
var healthFile = computed(() => store.current.healthFile)
var age = computed(() => {
  var iso = profile.value.birthDate
  var birthYear = iso ? Number(iso.slice(0, 4)) : profile.value.birthYear
  if (!birthYear) return null
  var now = new Date()
  var years = now.getFullYear() - birthYear
  if (iso) {
    var birthMonth = Number(iso.slice(5, 7))
    var birthDay = Number(iso.slice(8, 10))
    if (now.getMonth() + 1 < birthMonth || (now.getMonth() + 1 === birthMonth && now.getDate() < birthDay)) years -= 1
  }
  return years >= 0 && years <= 130 ? years : null
})
var contacts = computed(() => healthFile.value.emergencyContacts)
var doctors = computed(() => healthFile.value.doctors.filter((item) => item.phone))

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}
</script>

<template>
  <PageCard title="کارت اضطراری">
    <div class="flex items-center justify-between gap-2 rounded-xl bg-teal-50 p-3 dark:bg-teal-500/10">
      <div class="flex flex-col gap-0.5">
        <p class="font-semibold">
          {{ profile.name }}
          <span class="muted">({{ PROFILE_ROLES[profile.role] }})</span>
        </p>
        <p class="muted">
          <span v-if="age !== null">سن تقریبی: {{ age }} سال</span>
          <span v-if="age !== null && healthFile.bloodType"> · </span>
          <span v-if="healthFile.bloodType">گروه خونی: <b dir="ltr">{{ healthFile.bloodType }}</b></span>
          <span v-if="age === null && !healthFile.bloodType">اطلاعات پایه هنوز کامل نشده است.</span>
        </p>
      </div>
      <AppIcon name="heart" class="size-7 shrink-0 text-teal-600 dark:text-teal-300" />
    </div>

    <dl class="grid gap-2 text-sm sm:grid-cols-2">
      <div class="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
        <dt class="muted">آلرژی‌ها</dt>
        <dd>{{ healthFile.allergies || 'ثبت نشده' }}</dd>
      </div>
      <div class="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
        <dt class="muted">بیماری‌ها و شرایط خاص</dt>
        <dd>{{ healthFile.conditions || 'ثبت نشده' }}</dd>
      </div>
    </dl>

    <div class="flex flex-col gap-2">
      <h3 class="text-sm font-semibold">تماس‌های اضطراری</h3>
      <p v-if="!contacts.length" class="muted">هنوز تماس اضطراری ثبت نشده است. از تب «پرونده» شمارهٔ نزدیکان را اضافه کنید.</p>
      <a
        v-for="item in contacts"
        :key="item.id"
        :href="telHref(item.phone)"
        class="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-rose-50 p-3 text-sm text-rose-700 ring-1 ring-rose-200 transition active:scale-[0.99] dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-500/30"
      >
        <span><b>{{ item.name }}</b> <span class="opacity-75">{{ item.relation }}</span></span>
        <span class="inline-flex items-center gap-1.5 font-semibold" dir="ltr">
          <AppIcon name="phone" class="size-4" />
          {{ item.phone }}
        </span>
      </a>
    </div>

    <div v-if="doctors.length" class="flex flex-col gap-2">
      <h3 class="text-sm font-semibold">پزشکان</h3>
      <a
        v-for="item in doctors"
        :key="item.id"
        :href="telHref(item.phone)"
        class="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm transition active:scale-[0.99] dark:bg-slate-800/60"
      >
        <span>{{ item.name }} <span class="muted">{{ item.specialty }}</span></span>
        <span class="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-300" dir="ltr">
          <AppIcon name="phone" class="size-4" />
          {{ item.phone }}
        </span>
      </a>
    </div>
  </PageCard>
</template>
