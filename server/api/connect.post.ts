import { getConnector } from '../connectors'
import { startConnectFlow } from '../utils/connect'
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
  const origin = getRequestURL(event).origin
  const callbackUrl = `${origin}/?connected=${connector.id}`

  try {
    const { url } = await startConnectFlow(connector, userId, callbackUrl)
    return { url }
  }
  catch (error) {
    throwConnectError(error)
  }
})
