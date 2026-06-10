import { connectors } from '../connectors'
import { probeStatus } from '../utils/connect'
import { getConnectUserId } from '../utils/user'

export default defineEventHandler(async (event) => {
  const userId = getConnectUserId(event)

  const summaries = await Promise.all(
    connectors.map(async (connector) => {
      const status = await probeStatus(connector, userId)

      return {
        id: connector.id,
        name: connector.name,
        description: connector.description,
        icon: connector.icon,
        connectorUid: connector.connector,
        testLabel: connector.test.label,
        status,
        connectedAs: status.state === 'connected' ? status.label : undefined,
      }
    }),
  )

  return summaries
})
