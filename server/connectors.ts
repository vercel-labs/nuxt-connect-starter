import type { ConnectorDef } from '#shared/types/connector'

export const connectors: ConnectorDef[] = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Verify repository access with a live API call.',
    // Vercel Connect UID — must match `vercel connect list` (e.g. github/<app-name>)
    connector: 'github/nuxt-connect-starter',
    icon: 'i-simple-icons-github',
    scopes: ['repo'],
    test: {
      label: 'List my repositories',
      run: async (token) => {
        const res = await fetch('https://api.github.com/user/repos?per_page=5', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github+json',
            'User-Agent': 'nuxt-connect-starter',
          },
        })

        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
        }

        const repos = await res.json() as Array<{ full_name: string }>
        return repos.map(repo => repo.full_name)
      },
    },
  },
  {
    id: 'linear',
    name: 'Linear',
    description: 'List issues via MCP or GraphQL fallback.',
    // Vercel Connect UID — must match `vercel connect list` (e.g. mcp.linear.app/<name>)
    connector: 'mcp.linear.app/linear',
    icon: 'i-simple-icons-linear',
    scopes: ['*'],
    test: {
      label: 'List my issues',
      run: async (token) => {
        const mcpResult = await fetchLinearIssuesViaMcp(token)
        if (mcpResult.ok) {
          return mcpResult.results
        }

        const graphqlResult = await fetchLinearIssuesViaGraphql(token)
        if (graphqlResult.ok) {
          return graphqlResult.results
        }

        throw new Error(mcpResult.error ?? graphqlResult.error ?? 'Linear test failed')
      },
    },
  },
]

export function getConnector(id: string): ConnectorDef {
  const connector = connectors.find(entry => entry.id === id)

  if (!connector) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Connector not found',
    })
  }

  return connector
}
