import { getConnector } from '../connectors'
import { mintUserToken, probeStatus } from '../utils/connect'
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

  try {
    const status = await probeStatus(connector, userId)
    const installationId = status.state === 'connected' ? status.installationId : undefined
    const token = await mintUserToken(connector, userId, installationId)
    const results = await connector.test.run(token)
    return { results }
  }
  catch (error) {
    throwConnectError(error)
  }
})
