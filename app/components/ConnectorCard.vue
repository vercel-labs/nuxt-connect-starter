<script setup lang="ts">
const props = defineProps<{
  connector: ConnectorSummary
}>()

const emit = defineEmits<{
  refresh: []
}>()

const {
  status,
  canConnect,
  isConnected,
  needsSetup,
  setupStatus,
  errorStatus,
  hintLines,
  connecting,
  testing,
  revoking,
  showRevokeModal,
  testResults,
  actionError,
  parsedResults,
  resultsHeading,
  connect,
  test,
  revoke,
  clearResults,
} = useConnector(() => props.connector, () => emit('refresh'))
</script>

<template>
  <div class="px-4 py-4 transition-colors hover:bg-elevated/40 sm:px-5">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="flex min-w-0 items-start gap-3">
        <div class="flex size-10 shrink-0 items-center justify-center rounded-md border border-default bg-default">
          <UIcon
            :name="connector.icon"
            class="size-5 text-highlighted"
          />
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-sm font-medium text-highlighted">
              {{ connector.name }}
            </h2>
            <UBadge
              :label="status.label"
              :color="status.color"
              variant="subtle"
              size="sm"
            />
          </div>
          <p
            v-if="connector.connectedAs"
            class="mt-1 text-xs text-primary"
          >
            Connected as {{ connector.connectedAs }}
          </p>
          <p
            class="mt-1 text-xs"
            :class="connector.connectedAs ? 'text-dimmed' : 'text-muted'"
          >
            {{ connector.description }}
          </p>
        </div>
      </div>

      <div class="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        <UButton
          v-if="canConnect"
          color="primary"
          :loading="connecting"
          trailing-icon="i-lucide-arrow-up-right"
          @click="connect"
        >
          Connect
        </UButton>

        <template v-if="isConnected">
          <UButton
            color="primary"
            variant="soft"
            :loading="testing"
            @click="test"
          >
            {{ connector.testLabel }}
          </UButton>
          <UButton
            color="neutral"
            variant="ghost"
            @click="() => { showRevokeModal = true }"
          >
            Revoke
          </UButton>
        </template>
      </div>
    </div>

    <div
      v-if="needsSetup"
      class="mt-4 space-y-2 rounded-md border border-default bg-default p-3"
    >
      <p class="text-xs text-toned">
        {{ setupStatus?.message }}
      </p>
      <p class="font-mono text-xs text-dimmed">
        {{ connector.connectorUid }}
      </p>
      <div
        v-if="hintLines.length"
        class="space-y-1.5"
      >
        <template
          v-for="(line, index) in hintLines"
          :key="index"
        >
          <code
            v-if="isCliHintLine(line)"
            class="block rounded-sm border border-default bg-muted px-2.5 py-1.5 font-mono text-xs text-primary"
          >{{ line }}</code>
          <p
            v-else
            class="text-xs text-muted"
          >
            {{ line }}
          </p>
        </template>
      </div>
    </div>

    <UAlert
      v-else-if="errorStatus"
      color="error"
      variant="subtle"
      class="mt-4"
      :description="errorStatus.message"
    />

    <UAlert
      v-if="actionError"
      color="error"
      variant="subtle"
      class="mt-4"
      :description="actionError"
    />

    <div
      v-if="testResults?.length"
      class="mt-4 overflow-hidden rounded-md border border-default bg-default"
    >
      <div class="flex items-center justify-between border-b border-default px-3 py-2">
        <p class="text-[10px] font-medium uppercase tracking-widest text-muted">
          {{ parsedResults.length }} {{ resultsHeading }}
        </p>
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-x"
          aria-label="Clear results"
          @click="clearResults"
        />
      </div>

      <ul class="divide-y divide-default">
        <li
          v-for="(result, index) in parsedResults"
          :key="index"
          class="flex items-start gap-2.5 px-3 py-2.5"
        >
          <UIcon
            :name="connector.id === 'linear' ? 'i-lucide-circle-dashed' : 'i-lucide-git-branch'"
            class="mt-0.5 size-3.5 shrink-0 text-dimmed"
          />
          <div class="min-w-0 flex-1">
            <template v-if="connector.id === 'github'">
              <p class="truncate font-mono text-xs text-toned">
                {{ result.title }}
              </p>
            </template>
            <template v-else>
              <div
                v-if="result.id || result.tag"
                class="mb-1 flex flex-wrap items-center gap-1.5"
              >
                <span
                  v-if="result.id"
                  class="font-mono text-xs font-medium text-primary"
                >
                  {{ result.id }}
                </span>
                <UBadge
                  v-if="result.tag"
                  :label="result.tag"
                  :color="tagColor(result.tag)"
                  variant="soft"
                  size="xs"
                  class="uppercase"
                />
              </div>
              <p class="text-sm leading-snug text-default">
                {{ result.title }}
              </p>
            </template>
          </div>
        </li>
      </ul>
    </div>

    <UModal
      v-model:open="showRevokeModal"
      :title="`Revoke ${connector.name}?`"
      description="This removes the authorization. You can connect again anytime."
    >
      <template #footer>
        <UButton
          color="neutral"
          variant="ghost"
          @click="() => { showRevokeModal = false }"
        >
          Cancel
        </UButton>
        <UButton
          color="error"
          :loading="revoking"
          @click="revoke"
        >
          Revoke
        </UButton>
      </template>
    </UModal>
  </div>
</template>
