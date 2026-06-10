<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const items: TimelineItem[] = [
  {
    value: 1,
    title: 'User connects',
    description: 'OAuth flow via Connect. One click per integration.',
    icon: 'i-lucide-plug',
  },
  {
    value: 2,
    title: 'Connect stores the grant',
    description: 'Keyed by connector and your user id. No token table needed.',
    icon: 'i-lucide-database',
  },
  {
    value: 3,
    title: 'Your server calls getToken()',
    description: 'Short-lived token on every request. Refresh is automatic.',
    icon: 'i-lucide-code',
  },
]
</script>

<template>
  <div>
    <p class="text-[10px] font-medium uppercase tracking-widest text-muted">
      How it works
    </p>

    <UTimeline
      :items="items"
      :default-value="3"
      color="neutral"
      size="xs"
      class="mt-4"
    />
  </div>
</template>
