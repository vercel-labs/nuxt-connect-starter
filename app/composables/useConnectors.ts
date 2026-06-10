/**
 * Loads connector summaries and handles the OAuth return query (`?connected=`).
 */
export function useConnectors() {
  const route = useRoute()
  const router = useRouter()
  const toast = useToast()

  const { data: connectors, pending, error, refresh } = useFetch<ConnectorSummary[]>('/api/connectors')

  const isInitialLoad = computed(() => pending.value && !connectors.value)

  async function handleOAuthReturn() {
    const connectedId = route.query.connected
    if (!connectedId || typeof connectedId !== 'string') {
      return
    }

    await refresh()

    const name = connectors.value?.find(c => c.id === connectedId)?.name
      ?? connectedId.charAt(0).toUpperCase() + connectedId.slice(1)

    toast.add({
      title: `${name} connected`,
      description: 'Run a test to verify the integration works.',
      color: 'success',
      icon: 'i-lucide-check-circle',
    })

    await router.replace({ query: {} })
  }

  onMounted(handleOAuthReturn)
  watch(() => route.query.connected, handleOAuthReturn)

  return {
    connectors,
    pending,
    error,
    refresh,
    isInitialLoad,
  }
}
