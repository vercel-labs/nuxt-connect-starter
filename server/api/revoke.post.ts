import { getConnector } from '../connectors'
import { probeStatus, revokeConnection } from '../utils/connect'
import { throwConnectError } from '../utils/errors'
import { getConnectUserId } from '../utils/user'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ id?: string }>(event)

  if (!body.id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing connector id',
    })
  }

  const connector = getConnector(body.id)
  const userId = getConnectUserId(event)
  const status = await probeStatus(connector, userId)
  const installationId = status.state === 'connected' ? status.installationId : undefined

  try {
    await revokeConnection(connector, userId, installationId)
    return { ok: true }
  }
  catch (error) {
    throwConnectError(error)
  }
})
