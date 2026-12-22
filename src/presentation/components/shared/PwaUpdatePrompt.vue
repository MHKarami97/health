<script setup lang="ts">
import { useRegisterSW } from 'virtual:pwa-register/vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'

var { needRefresh, updateServiceWorker } = useRegisterSW()

function reload(): void {
  void updateServiceWorker()
}

function dismiss(): void {
  needRefresh.value = false
}
</script>

<template>
  <div v-if="needRefresh" class="fixed inset-x-0 bottom-24 z-40 px-4" role="status">
    <div class="mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-2xl bg-slate-900 p-3 text-white shadow-xl ring-1 ring-slate-700 dark:bg-slate-800">
      <span class="flex items-center gap-2 text-sm">
        <AppIcon name="refresh" class="size-4 shrink-0 text-teal-300" />
        نسخهٔ جدید برنامه آماده است. برای دریافت، به‌روزرسانی کنید.
      </span>
      <span class="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          class="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-medium transition hover:bg-teal-500 active:scale-95"
          @click="reload"
        >
          به‌روزرسانی
        </button>
        <button type="button" class="rounded-xl p-1.5 text-slate-300 transition hover:bg-white/10 active:scale-95" aria-label="بستن" @click="dismiss">
          <AppIcon name="close" class="size-4" />
        </button>
      </span>
    </div>
  </div>
</template>
