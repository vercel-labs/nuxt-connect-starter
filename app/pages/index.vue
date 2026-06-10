<script setup lang="ts">
const site = useSite()
useSiteSeo()

const { connectors, error, refresh, isInitialLoad } = useConnectors()
</script>

<template>
  <div class="relative min-h-dvh bg-default text-default">
    <div
      aria-hidden="true"
      class="hero-glow pointer-events-none absolute inset-x-0 top-0 h-96"
    />

    <main class="relative mx-auto max-w-2xl px-6 py-10 sm:py-14">
      <header class="mb-8">
        <BrandMark size="lg" />
      </header>

      <div
        v-if="isInitialLoad"
        class="overflow-hidden rounded-md ring ring-default bg-muted shadow-sm"
      >
        <div class="border-b border-default px-5 py-4">
          <USkeleton class="h-3 w-24" />
          <USkeleton class="mt-2 h-4 w-64" />
        </div>
        <div class="divide-y divide-default">
          <USkeleton
            v-for="index in 2"
            :key="index"
            class="mx-5 my-4 h-20 rounded-md"
          />
        </div>
      </div>

      <UAlert
        v-else-if="error"
        color="error"
        variant="subtle"
        title="Failed to load connectors"
        :description="error.message"
      />

      <section
        v-else
        class="overflow-hidden rounded-md ring ring-default bg-muted shadow-sm"
      >
        <div class="border-b border-default px-5 py-4">
          <p class="text-[10px] font-medium uppercase tracking-widest text-muted">
            Integrations
          </p>
          <p class="mt-1 text-sm text-muted">
            OAuth connectors attached to your Vercel project.
          </p>
        </div>

        <div class="divide-y divide-default">
          <ConnectorCard
            v-for="connector in connectors"
            :key="connector.id"
            :connector="connector"
            @refresh="refresh()"
          />
        </div>
      </section>

      <section
        v-if="!isInitialLoad && !error"
        class="mt-12 space-y-10 border-t border-default pt-10"
      >
        <ConnectCompare />
        <HowItWorks />
        <CodePeek />
      </section>

      <footer class="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2">
        <UButton
          label="Deploy"
          variant="link"
          color="neutral"
          size="xs"
          icon="i-simple-icons-vercel"
          :to="site.deployUrl"
          target="_blank"
        />
        <span
          aria-hidden="true"
          class="text-muted"
        >·</span>
        <UButton
          label="GitHub Repository"
          variant="link"
          color="neutral"
          size="xs"
          icon="i-simple-icons-github"
          :to="site.repo"
          target="_blank"
        />
        <span
          aria-hidden="true"
          class="text-muted"
        >·</span>
        <UButton
          label="Connect docs"
          variant="link"
          color="neutral"
          size="xs"
          icon="i-simple-icons-vercel"
          to="https://vercel.com/docs/connect"
          target="_blank"
        />
        <span
          aria-hidden="true"
          class="text-muted"
        >·</span>
        <UButton
          label="Nuxt"
          variant="link"
          color="primary"
          size="xs"
          icon="i-simple-icons-nuxtdotjs"
          to="https://nuxt.com"
          target="_blank"
        />
      </footer>
    </main>
  </div>
</template>
