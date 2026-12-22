<script setup lang="ts" generic="T extends string">
import { nextTick, ref, watch } from 'vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'

var props = defineProps<{ tabs: { id: T; label: string; icon?: IconName }[]; modelValue: T }>()
defineEmits<{ (event: 'update:modelValue', value: T): void }>()

var listRef = ref<HTMLElement | null>(null)

watch(
  () => props.modelValue,
  async () => {
    await nextTick()
    listRef.value?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    })
  },
  { immediate: true }
)
</script>

<template>
  <div
    ref="listRef"
    class="flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-slate-200/70 p-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:bg-slate-800/70"
    role="tablist"
  >
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      :aria-selected="tab.id === modelValue"
      class="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[11px] font-medium transition sm:px-3 sm:text-xs"
      :class="tab.id === modelValue
        ? 'bg-white text-teal-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-teal-300 dark:ring-slate-700'
        : 'text-slate-600 hover:bg-white/50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/50 dark:hover:text-slate-100'"
      @click="$emit('update:modelValue', tab.id)"
    >
      <AppIcon v-if="tab.icon" :name="tab.icon" class="size-4" />
      {{ tab.label }}
    </button>
  </div>
</template>
