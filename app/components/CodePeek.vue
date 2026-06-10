<script setup lang="ts">
const open = ref(true)

const snippet = `const token = await getToken('mcp.linear.app/linear', {
  subject: { type: 'user', id: userId },
  scopes: ['*'],
})

// call Linear, GitHub, or any provider API`
</script>

<template>
  <UCollapsible
    v-model:open="open"
    :unmount-on-hide="false"
    class="group flex flex-col gap-3"
  >
    <button
      type="button"
      class="flex w-full items-center justify-between gap-4 text-left"
    >
      <div>
        <p class="text-[10px] font-medium uppercase tracking-widest text-muted">
          Server pattern
        </p>
        <p class="mt-1 text-sm text-muted">
          About five lines replace a full OAuth stack.
        </p>
      </div>
      <UIcon
        name="i-lucide-chevron-down"
        class="size-4 shrink-0 text-dimmed transition-transform duration-200 group-data-[state=open]:rotate-180"
      />
    </button>

    <template #content>
      <pre class="overflow-x-auto rounded-md border border-default bg-default px-4 py-3 font-mono text-xs leading-relaxed text-toned"><code>{{ snippet }}</code></pre>
    </template>
  </UCollapsible>
</template>
