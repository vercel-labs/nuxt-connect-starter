import type { ConnectorDef, ConnectorStatus } from '#shared/types/connector'
import {
  ConnectError,
  ConnectorInstallationRequiredError,
  getToken,
  getTokenResponse,
  NoValidTokenError,
  revokeToken,
  startAuthorization,
  UserAuthorizationRequiredError,
} from '@vercel/connect'

function userSubject(userId: string) {
  return { type: 'user' as const, id: userId }
}

function tokenParams(def: ConnectorDef, userId: string, installationId?: string) {
  return {
    subject: userSubject(userId),
    scopes: def.scopes,
    ...(installationId ? { installationId } : {}),
  }
}

function formatSetupHint(def: ConnectorDef, reason: 'missing' | 'not_linked') {
  if (reason === 'missing') {
    return [
      `Create the connector, then attach it to this project:`,
      def.id === 'linear'
        ? 'vercel connect create mcp.linear.app --name linear'
        : 'Create a GitHub connector in the Vercel dashboard',
      `vercel connect attach ${def.connector}`,
      `Update the connector UID in server/connectors.ts if it differs from \`vercel connect list\`.`,
    ].join('\n')
  }

  return `Run: vercel connect attach ${def.connector}`
}

function mapConnectError(error: unknown, def: ConnectorDef): ConnectorStatus {
  if (error instanceof UserAuthorizationRequiredError || error instanceof NoValidTokenError) {
    return { state: 'not_connected' }
  }

  if (error instanceof ConnectorInstallationRequiredError) {
    return { state: 'installation_required' }
  }

  if (error instanceof ConnectError) {
    const code = error.code?.toLowerCase()
    const message = error.message.toLowerCase()

    if (
      code === 'connector_not_found'
      || code === 'client_not_found'
      || message.includes('connector not found')
      || message.includes('no connector found')
    ) {
      return {
        state: 'setup_required',
        message: `Connector "${def.connector}" is not registered on your Vercel team.`,
        hint: formatSetupHint(def, 'missing'),
      }
    }

    if (
      code === 'client_not_linked_to_project'
      || code === 'client_not_enabled_for_environment'
      || message.includes('not linked')
      || message.includes('not enabled for environment')
    ) {
      return {
        state: 'setup_required',
        message: `Connector "${def.connector}" is not attached to this project.`,
        hint: formatSetupHint(def, 'not_linked'),
      }
    }

    return { state: 'error', message: error.message }
  }

  if (error instanceof Error) {
    return { state: 'error', message: error.message }
  }

  return { state: 'error', message: 'Unknown Connect error' }
}

export async function probeStatus(def: ConnectorDef, userId: string): Promise<ConnectorStatus> {
  try {
    const response = await getTokenResponse(
      def.connector,
      tokenParams(def, userId),
      { forceRefresh: true },
    )

    return {
      state: 'connected',
      installationId: response.installationId,
      label: response.name,
    }
  }
  catch (error) {
    return mapConnectError(error, def)
  }
}

export async function mintUserToken(
  def: ConnectorDef,
  userId: string,
  installationId?: string,
): Promise<string> {
  return getToken(
    def.connector,
    tokenParams(def, userId, installationId),
    { forceRefresh: true },
  )
}

export async function startConnectFlow(
  def: ConnectorDef,
  userId: string,
  callbackUrl: string,
) {
  return startAuthorization(
    def.connector,
    tokenParams(def, userId),
    { callbackUrl },
  )
}

export async function revokeConnection(
  def: ConnectorDef,
  userId: string,
  installationId?: string,
): Promise<void> {
  await revokeToken(
    def.connector,
    {
      subject: userSubject(userId),
      ...(installationId ? { installationId } : {}),
    },
  )
}
