<script setup lang="ts">
const withoutConnect = [
  'OAuth app and redirect URLs per provider',
  'CLIENT_ID and CLIENT_SECRET in env',
  'Store and encrypt refresh tokens',
  'Custom token refresh jobs',
]

const withConnect = [
  'One vercel connect attach',
  'Only VERCEL_OIDC_TOKEN locally',
  'Connect stores grants for you',
  'getToken() returns a fresh token',
]
</script>

<template>
  <div>
    <p class="text-[10px] font-medium uppercase tracking-widest text-muted">
      Without vs with Connect
    </p>

    <div class="mt-4 grid gap-8 sm:grid-cols-2 sm:gap-6">
      <ul class="space-y-2">
        <li
          v-for="item in withoutConnect"
          :key="item"
          class="flex items-start gap-2.5 text-sm text-muted"
        >
          <UIcon
            name="i-lucide-x"
            class="mt-0.5 size-3.5 shrink-0 text-dimmed"
          />
          <span>{{ item }}</span>
        </li>
      </ul>

      <ul class="space-y-2">
        <li
          v-for="item in withConnect"
          :key="item"
          class="flex items-start gap-2.5 text-sm text-toned"
        >
          <UIcon
            name="i-lucide-check"
            class="mt-0.5 size-3.5 shrink-0 text-primary"
          />
          <span>{{ item }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
