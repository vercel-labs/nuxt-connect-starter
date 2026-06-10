<script setup lang="ts">
const props = defineProps<{
  size?: 'sm' | 'lg'
}>()

const isLarge = computed(() => props.size !== 'sm')
</script>

<template>
  <div
    v-if="isLarge"
    class="space-y-5 pb-2"
  >
    <div class="flex items-center gap-2.5">
      <UIcon
        name="i-simple-icons-nuxtdotjs"
        class="size-5 text-primary"
      />
      <span class="text-xs text-dimmed">×</span>
      <UIcon
        name="i-simple-icons-vercel"
        class="size-4 text-highlighted"
      />
      <span class="text-xs text-dimmed">·</span>
      <span class="text-xs font-medium uppercase tracking-widest text-muted">
        Nuxt × Vercel Connect
      </span>
    </div>

    <div class="space-y-3">
      <h1 class="text-3xl font-semibold tracking-tight text-highlighted sm:text-4xl">
        Integrations Hub
      </h1>
      <p class="max-w-md text-sm leading-relaxed text-muted">
        Connect GitHub and Linear via Vercel Connect. Verify access and run a live API test.
      </p>
    </div>
  </div>

  <div
    v-else
    class="flex items-center gap-2.5"
  >
    <UIcon
      name="i-simple-icons-nuxtdotjs"
      class="size-5 text-primary"
    />
    <span class="text-xs text-dimmed">×</span>
    <UIcon
      name="i-simple-icons-vercel"
      class="size-4 text-highlighted"
    />
    <span class="text-sm font-semibold text-highlighted">
      Integrations Hub
    </span>
  </div>
</template>
