<script setup lang="ts">
import { ref } from 'vue'
import ProfilePanel from '@presentation/components/settings/ProfilePanel.vue'
import GoalsPanel from '@presentation/components/settings/GoalsPanel.vue'
import SecurityPanel from '@presentation/components/settings/SecurityPanel.vue'
import CloudBackupCard from '@presentation/components/settings/CloudBackupCard.vue'
import DataPanel from '@presentation/components/settings/DataPanel.vue'
import PageCard from '@presentation/components/shared/PageCard.vue'
import DisclaimerBanner from '@presentation/components/shared/DisclaimerBanner.vue'
import ThemeSwitcher from '@presentation/components/settings/ThemeSwitcher.vue'
import AboutPanel from '@presentation/components/settings/AboutPanel.vue'
import TabBar from '@presentation/components/shared/TabBar.vue'
import type { IconName } from '@presentation/components/shared/icons'

type SettingsTab = 'general' | 'goals' | 'security' | 'backup' | 'about'

var tab = ref<SettingsTab>('general')
var tabs: { id: SettingsTab; label: string; icon: IconName }[] = [
  { id: 'general', label: 'عمومی', icon: 'user' },
  { id: 'goals', label: 'اهداف', icon: 'target' },
  { id: 'security', label: 'امنیت', icon: 'shield' },
  { id: 'backup', label: 'پشتیبان', icon: 'cloud' },
  { id: 'about', label: 'درباره', icon: 'info' },
]
</script>

<template>
  <DisclaimerBanner />
  <TabBar v-model="tab" :tabs="tabs" />

  <template v-if="tab === 'general'">
    <ThemeSwitcher />
    <ProfilePanel />
  </template>

  <GoalsPanel v-else-if="tab === 'goals'" />

  <SecurityPanel v-else-if="tab === 'security'" />

  <template v-else-if="tab === 'backup'">
    <CloudBackupCard />
    <DataPanel />
    <PageCard title="منابع">
      <p class="muted">داده‌ها فقط در سیستم همین دستگاه ذخیره می‌شود و به هیچ سروری ارسال نمی‌شود.</p>
    </PageCard>
  </template>

  <AboutPanel v-else />
</template>
