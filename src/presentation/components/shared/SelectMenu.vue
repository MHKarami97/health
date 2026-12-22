<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AppIcon from '@presentation/components/shared/AppIcon.vue'
import type { IconName } from '@presentation/components/shared/icons'

export interface SelectOption {
  value: string
  label: string
  icon?: IconName
  hint?: string
}

var props = withDefaults(defineProps<{
  modelValue: string
  options: SelectOption[]
  label?: string
  placeholder?: string
}>(), {
  label: '',
  placeholder: 'انتخاب کنید',
})

var emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
}>()

var open = ref(false)
var root = ref<HTMLElement | null>(null)

var selected = computed(() => props.options.find((option) => option.value === props.modelValue) ?? null)
var selectedLabel = computed(() => selected.value?.label ?? props.placeholder)

function choose(value: string): void {
  emit('update:modelValue', value)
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
      class="flex h-10 w-full items-center justify-between gap-3 rounded-lg bg-slate-100 ps-3 pe-2.5 text-sm text-slate-900 ring-1 ring-transparent transition hover:bg-slate-200 focus:ring-teal-500 active:scale-[0.99] dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      :aria-label="label || placeholder"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="flex min-w-0 items-center gap-2">
        <AppIcon v-if="selected?.icon" :name="selected.icon" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
        <span class="truncate">{{ selectedLabel }}</span>
      </span>
      <AppIcon name="chevron-down" class="size-4 shrink-0 text-slate-400 transition" :class="open ? 'rotate-180' : ''" />
    </button>

    <div
      v-if="open"
      class="absolute inset-x-0 top-full z-50 mt-2 rounded-2xl bg-white p-1.5 shadow-lg ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
      role="listbox"
      :aria-label="label || placeholder"
    >
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        role="option"
        :aria-selected="option.value === modelValue"
        class="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start text-sm transition"
        :class="option.value === modelValue
          ? 'bg-teal-50 text-teal-800 dark:bg-teal-500/15 dark:text-teal-200'
          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'"
        @click="choose(option.value)"
      >
        <span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-teal-600 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-teal-300 dark:ring-slate-700">
          <AppIcon :name="option.icon ?? 'info'" class="size-4" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col">
          <span class="truncate font-medium">{{ option.label }}</span>
          <span v-if="option.hint" class="truncate text-[11px] text-slate-500 dark:text-slate-400">{{ option.hint }}</span>
        </span>
        <AppIcon v-if="option.value === modelValue" name="check" class="size-4 shrink-0 text-teal-600 dark:text-teal-300" />
      </button>
    </div>
  </div>
</template>
