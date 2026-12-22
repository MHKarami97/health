<script setup lang="ts">
import type { IconName } from './icons'

defineProps<{ name: IconName }>()

var gearAngles = [0, 45, 90, 135, 180, 225, 270, 315]
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <template v-if="name === 'home'">
      <path d="M4 10.9 12 4l8 6.9V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M3.4 10.3 12 3.4l8.6 6.9" />
      <path d="M5.5 9.3V19A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V9.3" />
      <path d="M9.8 20.5v-5.1a2.2 2.2 0 0 1 4.4 0v5.1" />
    </template>

    <template v-else-if="name === 'apple'">
      <path d="M12 8C10.8 7 9.2 6.4 7.6 6.8 5.4 7.4 4 9.6 4.3 12.4c.3 3.2 2.1 6.2 4.5 7.4 1.1.6 2.2.2 3.2-.4 1 .6 2.1 1 3.2.4 2.4-1.2 4.2-4.2 4.5-7.4.3-2.8-1.1-5-3.3-5.6-1.6-.4-3.2.2-4.4 1.2Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M12 8C10.8 7 9.2 6.4 7.6 6.8 5.4 7.4 4 9.6 4.3 12.4c.3 3.2 2.1 6.2 4.5 7.4 1.1.6 2.2.2 3.2-.4 1 .6 2.1 1 3.2.4 2.4-1.2 4.2-4.2 4.5-7.4.3-2.8-1.1-5-3.3-5.6-1.6-.4-3.2.2-4.4 1.2Z" />
      <path d="M12 8c0-1.5 0-2.7 0-3.8" />
      <path d="M12.3 5.9c.4-1.9 1.9-3 4.2-3.1-.1 2.1-1.5 3.4-4.2 3.1Z" />
      <path d="M8 10.2c-.8 1-1.1 2.1-1.1 3.2" />
    </template>

    <template v-else-if="name === 'activity'">
      <path d="M12 20.3C9.8 18.8 4 14.8 4 9.9 4 7.4 5.9 5.5 8.3 5.5c1.4 0 2.8.7 3.7 1.9.9-1.2 2.3-1.9 3.7-1.9 2.4 0 4.3 1.9 4.3 4.4 0 4.9-5.8 8.9-8 10.4Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M12 20.3C9.8 18.8 4 14.8 4 9.9 4 7.4 5.9 5.5 8.3 5.5c1.4 0 2.8.7 3.7 1.9.9-1.2 2.3-1.9 3.7-1.9 2.4 0 4.3 1.9 4.3 4.4 0 4.9-5.8 8.9-8 10.4Z" />
      <path d="M6.7 12.2h2.4l1.4-2.8 2.2 5.5 1.4-2.7h3.2" />
    </template>

    <template v-else-if="name === 'medical'">
      <rect x="3.5" y="7" width="17" height="13.5" rx="3.2" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M9 7V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V7" />
      <rect x="3.5" y="7" width="17" height="13.5" rx="3.2" />
      <path d="M12 11.2v5.4M9.3 13.9h5.4" />
    </template>

    <template v-else-if="name === 'check-circle'">
      <circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="12" r="8.6" />
      <path d="m8.2 12.4 2.5 2.5 5.1-5.4" />
    </template>

    <template v-else-if="name === 'users'">
      <circle cx="9" cy="8" r="3.2" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M3.2 19.5c0-3.1 2.6-5.2 5.8-5.2s5.8 2.1 5.8 5.2Z" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.2 19.5c0-3.1 2.6-5.2 5.8-5.2s5.8 2.1 5.8 5.2" />
      <path d="M15.4 5.5a2.9 2.9 0 0 1 0 5.5" />
      <path d="M17 14.7c2.2.5 3.8 2.3 3.8 4.8" />
    </template>

    <template v-else-if="name === 'settings'">
      <circle cx="12" cy="12" r="6.4" fill="currentColor" stroke="none" opacity=".12" />
      <circle cx="12" cy="12" r="6.4" />
      <circle cx="12" cy="12" r="2.8" />
      <rect
        v-for="angle in gearAngles"
        :key="angle"
        x="10.8"
        y="1.7"
        width="2.4"
        height="4.4"
        rx="1.2"
        :transform="`rotate(${angle} 12 12)`"
      />
    </template>

    <template v-else-if="name === 'lock'">
      <rect x="4.5" y="10.5" width="15" height="10" rx="3" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <rect x="4.5" y="10.5" width="15" height="10" rx="3" />
      <circle cx="12" cy="14.9" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 16.1v1.7" />
    </template>

    <template v-else-if="name === 'calendar'">
      <rect x="3.5" y="5.2" width="17" height="15.3" rx="3.2" fill="currentColor" stroke="none" opacity=".14" />
      <rect x="3.5" y="5.2" width="17" height="15.3" rx="3.2" />
      <path d="M8.2 3.2v3.8M15.8 3.2v3.8M3.5 9.8h17" />
      <circle cx="8" cy="13.7" r="1" fill="currentColor" stroke="none" />
      <path d="M11.2 13.7h4.8M11.2 17.1h3.4" />
    </template>

    <template v-else-if="name === 'pill'">
      <g transform="rotate(-45 12 12)">
        <path d="M12 8.4h3.9a3.6 3.6 0 0 1 0 7.2H12Z" fill="currentColor" stroke="none" opacity=".16" />
        <rect x="4.5" y="8.4" width="15" height="7.2" rx="3.6" />
        <path d="M12 8.4v7.2" />
      </g>
    </template>

    <template v-else-if="name === 'leaf'">
      <path d="M5 19.5C4.6 12.6 8.6 5.4 19.5 4.5 19.6 14.4 13.8 19.6 6.4 19.6c-.6 0-1 0-1.4-.1Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M5 19.5C4.6 12.6 8.6 5.4 19.5 4.5 19.6 14.4 13.8 19.6 6.4 19.6c-.6 0-1 0-1.4-.1Z" />
      <path d="M5.4 19.2c2.8-4.8 6.4-8.2 10.8-10.6" />
    </template>

    <template v-else-if="name === 'syringe'">
      <g transform="rotate(-45 12 12)">
        <rect x="7" y="8.4" width="9.4" height="7.2" rx="1.6" fill="currentColor" stroke="none" opacity=".14" />
        <path d="M3 12h4M16.4 12h4M20.4 9.6v4.8" />
        <rect x="7" y="8.4" width="9.4" height="7.2" rx="1.6" />
        <path d="M10.4 8.4V10.8M13.4 8.4V10.8" />
      </g>
    </template>

    <template v-else-if="name === 'file'">
      <path d="M7.5 3.5H13.5L19 9v10a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M7.5 3.5H13.5L19 9v10a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M13.5 3.5V9H19M9.2 13.2h5.6M9.2 16.4h4" />
    </template>

    <template v-else-if="name === 'download'">
      <path d="M4.5 15.2h15v2.6a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M4.5 15.5v2.3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.3" />
      <path d="M12 4v10.2M7.8 10 12 14.2 16.2 10" />
    </template>

    <template v-else-if="name === 'upload'">
      <path d="M4.5 15.2h15v2.6a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M4.5 15.5v2.3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.3" />
      <path d="M12 14.5V4.2M7.8 8.4 12 4.2l4.2 4.2" />
    </template>

    <template v-else-if="name === 'cloud'">
      <path d="M7.2 18.6H17.4A3.8 3.8 0 0 0 18 11.1 5.7 5.7 0 0 0 7 9.7 4.5 4.5 0 0 0 7.2 18.6Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M7.2 18.6H17.4A3.8 3.8 0 0 0 18 11.1 5.7 5.7 0 0 0 7 9.7 4.5 4.5 0 0 0 7.2 18.6Z" />
      <path d="m9.3 13.8 2 2 3.5-3.8" />
    </template>

    <template v-else-if="name === 'shield'">
      <path d="M12 3.2 19 6v5.6c0 4.3-2.9 7.6-7 9.2-4.1-1.6-7-4.9-7-9.2V6Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M12 3.2 19 6v5.6c0 4.3-2.9 7.6-7 9.2-4.1-1.6-7-4.9-7-9.2V6Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
    </template>

    <template v-else-if="name === 'link'">
      <path d="M10.2 13.8a4.2 4.2 0 0 0 5.9 0l2.9-2.9A4.2 4.2 0 0 0 13.1 5l-1.3 1.3" />
      <path d="M13.8 10.2a4.2 4.2 0 0 0-5.9 0l-2.9 2.9A4.2 4.2 0 0 0 11 19l1.3-1.3" />
    </template>

    <template v-else-if="name === 'refresh'">
      <path d="M19.5 12a7.5 7.5 0 0 1-12.9 5.2M4.5 12a7.5 7.5 0 0 1 12.9-5.2" />
      <path d="M17.4 3.3v3.6h-3.6M6.6 20.7v-3.6h3.6" />
    </template>

    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="3.7" fill="currentColor" stroke="none" opacity=".16" />
      <circle cx="12" cy="12" r="3.7" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
    </template>

    <template v-else-if="name === 'moon'">
      <path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z" />
      <path d="M17.2 4.4v2.2M16.1 5.5h2.2" />
    </template>

    <template v-else-if="name === 'monitor'">
      <rect x="3" y="4.5" width="18" height="12" rx="2.5" fill="currentColor" stroke="none" opacity=".14" />
      <rect x="3" y="4.5" width="18" height="12" rx="2.5" />
      <path d="M8.5 20h7M12 16.5V20" />
    </template>

    <template v-else-if="name === 'user'">
      <circle cx="12" cy="8" r="3.5" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M4.7 20c0-4 3.3-6.6 7.3-6.6s7.3 2.6 7.3 6.6Z" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.7 20c0-4 3.3-6.6 7.3-6.6s7.3 2.6 7.3 6.6" />
    </template>

    <template v-else-if="name === 'target'">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'info'">
      <circle cx="12" cy="12" r="8.6" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 10.9v5" />
      <circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'globe'">
      <circle cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" opacity=".12" />
      <circle cx="12" cy="12" r="8.5" />
      <ellipse cx="12" cy="12" rx="3.6" ry="8.5" />
      <path d="M3.5 12h17" />
    </template>

    <template v-else-if="name === 'external-link'">
      <path d="M13 4.5h6.5V11M19.5 4.5 11 13" />
      <path d="M19 13.5v4a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
    </template>

    <template v-else-if="name === 'trash'">
      <path d="M4.5 7h15M9.5 3.8h5" />
      <path d="M6.5 7l.8 11.4A1.8 1.8 0 0 0 9.1 20h5.8a1.8 1.8 0 0 0 1.8-1.6L17.5 7" />
      <path d="M10 10.6v5.6M14 10.6v5.6" />
    </template>

    <template v-else-if="name === 'warning'">
      <path d="M10.5 4.5 3.4 17a1.8 1.8 0 0 0 1.6 2.7h14a1.8 1.8 0 0 0 1.6-2.7L13.5 4.5a1.75 1.75 0 0 0-3 0Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M10.5 4.5 3.4 17a1.8 1.8 0 0 0 1.6 2.7h14a1.8 1.8 0 0 0 1.6-2.7L13.5 4.5a1.75 1.75 0 0 0-3 0Z" />
      <path d="M12 9.4v4.3" />
      <circle cx="12" cy="16.4" r="1" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'elder'">
      <circle cx="9.2" cy="6.8" r="3" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="9.2" cy="6.8" r="3" />
      <path d="M4 20c.2-4.4 2.1-7 5.2-7 2.1 0 3.7.9 4.7 2.5" />
      <path d="M12.6 15.2 16 13" />
      <path d="M17.4 5.6v11.2a2.1 2.1 0 0 0 4.2 0" />
    </template>

    <template v-else-if="name === 'baby'">
      <circle cx="12" cy="8" r="3.4" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M5.2 20c0-3.8 2.8-6.4 6.8-6.4s6.8 2.6 6.8 6.4Z" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5.2 20c0-3.8 2.8-6.4 6.8-6.4s6.8 2.6 6.8 6.4" />
      <path d="M12 4.5c.1-1.2 1-2 2.3-2.1" />
    </template>

    <template v-else-if="name === 'phone'">
      <path d="M6.6 3.8h2.8l1.5 3.7-1.9 1.5a11.4 11.4 0 0 0 5.9 5.9l1.5-1.9 3.7 1.5v2.8a1.9 1.9 0 0 1-2.1 1.9C10.8 18.4 5.6 13.2 4.7 5.9A1.9 1.9 0 0 1 6.6 3.8Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M6.6 3.8h2.8l1.5 3.7-1.9 1.5a11.4 11.4 0 0 0 5.9 5.9l1.5-1.9 3.7 1.5v2.8a1.9 1.9 0 0 1-2.1 1.9C10.8 18.4 5.6 13.2 4.7 5.9A1.9 1.9 0 0 1 6.6 3.8Z" />
    </template>

    <template v-else-if="name === 'plus'">
      <path d="M12 5.5v13M5.5 12h13" />
    </template>

    <template v-else-if="name === 'close'">
      <path d="m6.5 6.5 11 11M17.5 6.5l-11 11" />
    </template>

    <template v-else-if="name === 'check'">
      <path d="m5 12.6 4.4 4.4L19 7.4" />
    </template>

    <template v-else-if="name === 'trophy'">
      <path d="M8 4.5h8V9a4 4 0 0 1-8 0Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M8 4.5h8V9a4 4 0 0 1-8 0Z" />
      <path d="M8 6H5.2v1.1a3.2 3.2 0 0 0 3.2 3.2M16 6h2.8v1.1a3.2 3.2 0 0 1-3.2 3.2" />
      <path d="M12 13v3.5M10 16.5h4M8.5 20h7" />
    </template>

    <template v-else-if="name === 'bowl'">
      <path d="M3.8 12a8.2 8.2 0 0 0 16.4 0Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M3.5 12h17" />
      <path d="M3.8 12a8.2 8.2 0 0 0 16.4 0" />
      <path d="M9 9.2c-.9-1.1.9-2 0-3.1M13.2 9.2c-.9-1.1.9-2 0-3.1M17.4 9.2c-.9-1.1.9-2 0-3.1" />
    </template>

    <template v-else-if="name === 'cart'">
      <path d="M3.5 4.5h1.8l2 10.3a1.8 1.8 0 0 0 1.8 1.5h8a1.8 1.8 0 0 0 1.8-1.5l1.3-6.6H6.4" />
      <circle cx="9.5" cy="19.6" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.6" r="1.3" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'chart'">
      <path d="M4 4.5v15h15.5" />
      <path d="m7.5 15.5 3.6-3.8 2.8 2.3 4.4-5" />
      <circle cx="18.4" cy="8.9" r="1.3" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'folder'">
      <path d="M3.5 7.4a2.2 2.2 0 0 1 2.2-2.2h3.6c.7 0 1.4.3 1.8.9l1.2 1.5h6a2.2 2.2 0 0 1 2.2 2.2v7.8a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2Z" fill="currentColor" stroke="none" opacity=".14" />
      <path d="M3.5 7.4a2.2 2.2 0 0 1 2.2-2.2h3.6c.7 0 1.4.3 1.8.9l1.2 1.5h6a2.2 2.2 0 0 1 2.2 2.2v7.8a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2Z" />
    </template>

    <template v-else-if="name === 'heart'">
      <path d="M12 20.3C9.8 18.8 4 14.8 4 9.9 4 7.4 5.9 5.5 8.3 5.5c1.4 0 2.8.7 3.7 1.9.9-1.2 2.3-1.9 3.7-1.9 2.4 0 4.3 1.9 4.3 4.4 0 4.9-5.8 8.9-8 10.4Z" fill="currentColor" stroke="none" opacity=".18" />
      <path d="M12 20.3C9.8 18.8 4 14.8 4 9.9 4 7.4 5.9 5.5 8.3 5.5c1.4 0 2.8.7 3.7 1.9.9-1.2 2.3-1.9 3.7-1.9 2.4 0 4.3 1.9 4.3 4.4 0 4.9-5.8 8.9-8 10.4Z" />
      <path d="M7.4 8.6c.4-.9 1.2-1.5 2.2-1.6" />
    </template>

    <template v-else-if="name === 'chevron-right'">
      <path d="m9.5 6 6 6-6 6" />
    </template>

    <template v-else-if="name === 'chevron-left'">
      <path d="m14.5 6-6 6 6 6" />
    </template>

    <template v-else-if="name === 'chevron-down'">
      <path d="m6 9.5 6 6 6-6" />
    </template>

    <template v-else-if="name === 'undo'">
      <path d="M8.8 7.2 5 11l3.8 3.8" />
      <path d="M5 11h9.3a4.7 4.7 0 0 1 0 9.4H11" />
    </template>

    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" opacity=".14" />
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.4V12l3 2" />
    </template>
  </svg>
</template>
