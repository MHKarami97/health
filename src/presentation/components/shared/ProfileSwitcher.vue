<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@application/stores/appStore'
import { PROFILE_ROLES } from '@domain/health/Profile'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'

var store = useAppStore()
var open = ref(false)
var root = ref<HTMLElement | null>(null)

var roleIcons: Record<string, IconName> = { adult: 'user', elderly: 'elder', child: 'baby' }
var current = computed(() => store.current.profile)

function select(id: string): void {
  store.setActiveProfile(id)
  open.value = false
}

function onDocumentClick(event: MouseEvent): void {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="flex max-w-28 items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-200 active:scale-95 sm:max-w-44 sm:gap-2 sm:px-3 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :aria-label="`تغییر پروفایل؛ پروفایل فعلی: ${current.name}`"
      @click="open = !open"
    >
      <AppIcon :name="roleIcons[current.role] ?? 'user'" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
      <span class="truncate">{{ current.name }}</span>
      <AppIcon name="chevron-right" class="size-3.5 shrink-0 transition" :class="open ? 'rotate-90' : ''" />
    </button>

    <div
      v-if="open"
      class="absolute end-0 top-full z-50 mt-2 w-64 rounded-2xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
      role="listbox"
      aria-label="پروفایل‌ها"
    >
      <p class="px-2.5 pt-1.5 pb-1 text-[11px] text-slate-500 dark:text-slate-400">تغییر پروفایل</p>
      <button
        v-for="profile in store.profiles"
        :key="profile.id"
        type="button"
        role="option"
        :aria-selected="profile.id === store.data.activeProfileId"
        class="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start text-sm transition"
        :class="profile.id === store.data.activeProfileId
          ? 'bg-teal-50 text-teal-800 dark:bg-teal-500/15 dark:text-teal-200'
          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'"
        @click="select(profile.id)"
      >
        <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-teal-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-teal-300 dark:ring-slate-700">
          <AppIcon :name="roleIcons[profile.role] ?? 'user'" class="size-4" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="truncate font-medium">{{ profile.name }}</span>
          <span class="text-[11px] text-slate-500 dark:text-slate-400">{{ PROFILE_ROLES[profile.role] }}</span>
        </span>
        <AppIcon v-if="profile.id === store.data.activeProfileId" name="check" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
      </button>
      <RouterLink
        to="/settings"
        class="mt-1 flex items-center gap-2 rounded-xl border-t border-slate-100 px-2.5 py-2 text-xs font-medium text-teal-700 hover:bg-teal-50 dark:border-slate-800 dark:text-teal-300 dark:hover:bg-teal-500/10"
        @click="open = false"
      >
        <AppIcon name="settings" class="size-4" />
        مدیریت پروفایل‌ها در تنظیمات
      </RouterLink>
    </div>
  </div>
</template>
