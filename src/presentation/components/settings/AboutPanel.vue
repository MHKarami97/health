<script setup lang="ts">
import PageCard from '@presentation/components/shared/PageCard.vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
</script>

<template>
  <PageCard title="درباره برنامه">
    <div class="flex items-start gap-3 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 p-4 ring-1 ring-teal-100 dark:from-teal-950/40 dark:to-emerald-950/30 dark:ring-teal-900/50">
      <span class="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-md shadow-teal-600/25">
        <AppIcon name="heart" class="size-6" />
      </span>
      <div class="flex flex-col gap-1">
        <p class="text-base font-bold text-teal-800 dark:text-teal-200">سلامت</p>
        <p class="text-xs leading-6 text-slate-600 dark:text-slate-300">
          همراه روزانهٔ سلامت برای ثبت تغذیه، فعالیت بدنی، عادت‌ها، داروها، نوبت‌ها و چکاپ‌های دوره‌ای با تقویم شمسی.
        </p>
      </div>
    </div>

    <div class="flex flex-wrap gap-2 text-[11px] font-medium text-teal-700 dark:text-teal-300">
      <span class="rounded-full bg-teal-50 px-2.5 py-1 ring-1 ring-teal-100 dark:bg-teal-950/40 dark:ring-teal-900/60">رایگان</span>
      <span class="rounded-full bg-teal-50 px-2.5 py-1 ring-1 ring-teal-100 dark:bg-teal-950/40 dark:ring-teal-900/60">ذخیره‌سازی محلی</span>
      <span class="rounded-full bg-teal-50 px-2.5 py-1 ring-1 ring-teal-100 dark:bg-teal-950/40 dark:ring-teal-900/60">تقویم شمسی</span>
    </div>

    <p class="muted">
      همهٔ داده‌های شما فقط در همین دستگاه ذخیره می‌شود و به هیچ سروری ارسال نمی‌شود. این برنامه ابزار پیگیری شخصی است و جایگزین توصیهٔ پزشک نیست.
    </p>
  </PageCard>

  <PageCard title="سازنده">
    <div class="flex items-center gap-3">
      <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
        <AppIcon name="user" class="size-5" />
      </span>
      <div class="flex flex-col gap-0.5">
        <p class="text-sm font-semibold">محمدحسین کرمی</p>
        <p class="muted">طراح و توسعه‌دهندهٔ برنامهٔ سلامت</p>
      </div>
    </div>

    <a
      href="https://mhkarami97.ir"
      target="_blank"
      rel="noopener noreferrer"
      class="group flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70 transition hover:bg-teal-50 hover:ring-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:bg-slate-800/60 dark:ring-slate-700/70 dark:hover:bg-teal-950/40 dark:hover:ring-teal-800"
    >
      <span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-teal-300 dark:ring-slate-700">
        <AppIcon name="globe" class="size-5" />
      </span>
      <span class="flex min-w-0 flex-1 flex-col gap-0.5">
        <span class="text-sm font-medium text-slate-800 transition group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-300">mhkarami97.ir</span>
        <span class="muted">وب‌سایت شخصی سازنده</span>
      </span>
      <AppIcon name="external-link" class="size-4 shrink-0 text-slate-400 transition group-hover:text-teal-600 dark:group-hover:text-teal-300" />
    </a>
  </PageCard>
</template>
