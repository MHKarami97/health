<script setup lang="ts">
import { useRoute } from 'vue-router'
import { RouterLink, RouterView } from 'vue-router'
import { useLockStore } from '@application/stores/lockStore'
import ProfileSwitcher from '@presentation/components/shared/ProfileSwitcher.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'

var route = useRoute()
var lockStore = useLockStore()

var tabs: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'خانه', icon: 'home' },
  { to: '/nutrition', label: 'تغذیه', icon: 'apple' },
  { to: '/activity', label: 'فعالیت', icon: 'activity' },
  { to: '/medical', label: 'پزشکی', icon: 'medical' },
  { to: '/care', label: 'مراقبت', icon: 'heart' },
  { to: '/habits', label: 'عادت‌ها', icon: 'check-circle' },
  { to: '/together', label: 'مشترک', icon: 'users' },
]

function isActive(path: string): boolean {
  return route.path === path
}
</script>

<template>
  <div class="mx-auto flex min-h-dvh w-full max-w-3xl flex-col">
    <header class="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <RouterLink to="/" class="flex items-center gap-2" aria-label="سلامت، صفحه اصلی">
        <span class="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-600/25">
          <AppIcon name="heart" class="size-5" />
        </span>
        <span class="text-lg font-bold text-teal-700 dark:text-teal-300">سلامت</span>
      </RouterLink>

      <div class="flex items-center gap-2">
        <ProfileSwitcher />
        <button
          v-if="lockStore.isEnabled"
          type="button"
          class="flex size-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200 active:scale-95 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          aria-label="قفل برنامه"
          @click="lockStore.lock()"
        >
          <AppIcon name="lock" class="size-[18px]" />
        </button>
        <RouterLink
          to="/settings"
          class="flex size-9 items-center justify-center rounded-xl transition active:scale-95"
          :class="isActive('/settings')
            ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/25'
            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'"
          aria-label="تنظیمات"
        >
          <AppIcon name="settings" class="size-[18px]" />
        </RouterLink>
      </div>
    </header>

    <main class="flex flex-1 flex-col gap-4 p-4 pb-28">
      <RouterView />
    </main>

    <nav class="fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]" aria-label="منوی اصلی">
      <div class="mx-auto flex max-w-3xl items-center justify-between gap-0.5 rounded-full bg-white/95 p-1.5 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200/80 backdrop-blur dark:bg-slate-900/95 dark:ring-slate-800">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="group flex min-w-0 items-center justify-center rounded-full text-[11px] transition-all duration-300"
          :class="isActive(tab.to)
            ? 'gap-1.5 bg-teal-600 px-3 py-2 font-semibold text-white shadow-md shadow-teal-600/25'
            : 'size-9 shrink-0 text-slate-500 hover:bg-slate-100 hover:text-teal-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-teal-300'"
          :aria-label="tab.label"
          :aria-current="isActive(tab.to) ? 'page' : undefined"
        >
          <AppIcon :name="tab.icon" class="size-5 shrink-0" />
          <span
            class="overflow-hidden whitespace-nowrap transition-all duration-300"
            :class="isActive(tab.to) ? 'max-w-24 opacity-100' : 'max-w-0 opacity-0'"
          >{{ tab.label }}</span>
        </RouterLink>
      </div>
    </nav>
  </div>
</template>
