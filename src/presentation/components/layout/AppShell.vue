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

    <nav class="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95" aria-label="منوی اصلی">
      <div class="mx-auto grid max-w-3xl grid-cols-7 px-1 pt-1.5 pb-1">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.to"
          :to="tab.to"
          class="group flex min-w-0 flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] transition sm:text-[11px]"
          :class="isActive(tab.to)
            ? 'font-semibold text-teal-700 dark:text-teal-300'
            : 'text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-300'"
          :aria-current="isActive(tab.to) ? 'page' : undefined"
        >
          <span
            class="flex h-8 w-9 items-center justify-center rounded-full transition-all duration-200 sm:w-12"
            :class="isActive(tab.to)
              ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25'
              : 'group-hover:bg-teal-50 dark:group-hover:bg-teal-500/10'"
          >
            <AppIcon :name="tab.icon" class="size-[18px] sm:size-5" />
          </span>
          <span class="max-w-full truncate">{{ tab.label }}</span>
        </RouterLink>
      </div>
    </nav>
  </div>
</template>
