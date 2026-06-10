# Nuxt + Vercel Connect Starter

A minimal **Integrations Hub** starter built with **Nuxt 4** and [Vercel Connect](https://vercel.com/docs/connect). Connect third-party tools via OAuth, see their status, and verify each integration with a one-click test — **without storing provider secrets** in your environment.

Includes **GitHub** and **Linear** out of the box. Tokens are minted server-side at runtime via Connect; locally you only need the OIDC token from `vercel env pull`.

## Prerequisites

- A [Vercel account](https://vercel.com)
- The [Vercel CLI](https://vercel.com/docs/cli)
- Node.js 18+
- pnpm

## Setup

```bash
pnpm install
vercel link
vercel env pull
```

Create and attach the two connectors:

```bash
# Linear (Custom OAuth) — UID is mcp.linear.app/<name>
vercel connect create mcp.linear.app --name linear
vercel connect attach mcp.linear.app/linear

# GitHub: create the managed connector from the Vercel dashboard, then attach it
vercel connect attach github/nuxt-connect-starter
```

Run `vercel connect list` to confirm connector UIDs, then **update the `connector` field** in [`server/connectors.ts`](server/connectors.ts) if yours differ:

```ts
connector: 'github/nuxt-connect-starter',  // GitHub
connector: 'mcp.linear.app/linear',        // Linear
```

Optional — set a canonical URL in production:

```bash
NUXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

Start the dev server:

```bash
pnpm dev
```

Open the hub, click **Connect** on each card, then **Test** to verify the integration works.

## Architecture

```
app/
├── pages/index.vue
├── composables/          # useConnectors, useConnector, useSite
├── components/           # ConnectorCard, BrandMark
└── utils/connector.ts    # status labels, test result parsing

shared/
├── types/connector.ts
└── utils/status.ts       # type guards for ConnectorStatus

server/
├── connectors.ts         # registry — add integrations here
├── api/                  # connectors, connect, revoke, test
└── utils/                # connect wrapper, user cookie, linear-mcp
```

Site metadata lives in [`app/app.config.ts`](app/app.config.ts).

## Adding a connector

The hub is config-driven: one entry in [`server/connectors.ts`](server/connectors.ts) = one card in the UI + one API target. No route or component changes needed.

**1. Register the connector on Vercel**

```bash
# Custom OAuth provider (e.g. Linear)
vercel connect create mcp.linear.app --name my-linear
vercel connect attach mcp.linear.app/my-linear

# Managed connector (e.g. GitHub) — create in the dashboard, then attach
vercel connect attach github/my-app
```

**2. Add an entry to the registry**

```ts
// server/connectors.ts
{
  id: 'notion',                              // your internal id — used in API + UI
  name: 'Notion',
  description: 'Read pages from your workspace.',
  connector: 'notion/my-app',                // UID from `vercel connect list`
  icon: 'i-simple-icons-notion',
  scopes: ['read_content'],
  test: {
    label: 'List recent pages',
    run: async (token) => {
      const res = await fetch('https://api.notion.com/v1/search', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ page_size: 5 }),
      })
      if (!res.ok) throw new Error(`Notion API error: ${res.status}`)
      const data = await res.json()
      return data.results.map((page: { id: string }) => page.id)
    },
  },
},
```

That's it — `GET /api/connectors`, `POST /api/connect`, `POST /api/test`, and `POST /api/revoke` all iterate this array.

## Using connections in a real app

This starter deliberately has **no database**. Connections still **persist** — Vercel Connect stores the OAuth grant and refresh token on your behalf. Your app only needs a **stable user identifier** to request fresh short-lived tokens at any time.

### How persistence works

```
User clicks Connect
  → startAuthorization(connector, { subject: { type: 'user', id: userId } })
  → user completes OAuth on the provider
  → Connect stores the grant keyed by (connector, subject)

Later, any server action
  → getToken(connector, { subject: { type: 'user', id: userId }, scopes })
  → Connect returns a fresh access token (refresh is automatic)
  → call the provider API with that token
```

You never store provider access or refresh tokens in your DB. Connect handles expiry and refresh.

### What this template does

[`server/utils/user.ts`](server/utils/user.ts) assigns an anonymous `connect_user_id` cookie. That is enough to demo the flow, but in production you should replace it with **your authenticated user's id** (from Better Auth, Clerk, a session, etc.):

```ts
// server/utils/user.ts — real app
export function getConnectUserId(event: H3Event): string {
  const session = await requireUserSession(event) // your auth layer
  return session.user.id                        // stable, unique per user
}
```

As long as the same `subject.id` is used for connect, status checks, and token minting, the Linear (or GitHub) connection survives page reloads, server restarts, and deploys.

### Calling a provider after connect

The test route is the pattern to reuse everywhere. [`server/api/test.post.ts`](server/api/test.post.ts) probes status, mints a token, then runs the connector's test function:

```ts
const userId = getConnectUserId(event)
const connector = getConnector('linear')

const status = await probeStatus(connector, userId)
if (status.state !== 'connected') {
  throw createError({ statusCode: 403, statusMessage: 'Linear not connected' })
}

const token = await mintUserToken(connector, userId, status.installationId)

// Use the token for any provider action — not just the test button
await createLinearIssue(token, { title: 'From my app', teamId: '…' })
```

Extract that into a server utility and call it from any API route, server action, or background job:

```ts
// server/utils/with-connector-token.ts
export async function withConnectorToken<T>(
  connectorId: string,
  userId: string,
  fn: (token: string) => Promise<T>,
): Promise<T> {
  const connector = getConnector(connectorId)
  const status = await probeStatus(connector, userId)

  if (status.state !== 'connected') {
    throw createError({ statusCode: 403, statusMessage: `${connector.name} not connected` })
  }

  const token = await mintUserToken(connector, userId, status.installationId)
  return fn(token)
}
```

```ts
// server/api/issues.post.ts — example real endpoint
export default defineEventHandler(async (event) => {
  const userId = getConnectUserId(event)
  const body = await readBody(event)

  return withConnectorToken('linear', userId, async (token) => {
    return createLinearIssue(token, body)
  })
})
```

Handle `UserAuthorizationRequiredError` / `NoValidTokenError` the same way as [`server/utils/connect.ts`](server/utils/connect.ts) — redirect the user back to the Connect flow.

### Optional: store metadata in your DB

You do **not** need a table for tokens. You may still want one for product UX:

| Store in your DB | Why |
| --- | --- |
| `user_id` → Connect `subject.id` | Already your auth user id — often nothing extra needed |
| `installation_id` | When a connector supports multiple workspaces/orgs per user |
| `connected_at`, `provider_label` | Show "Connected as hugo@acme.com" without probing every page load |

Connection state itself lives in Connect. Your DB is for display and business logic, not for holding secrets.

## Links

- [Vercel Connect docs](https://vercel.com/docs/connect)
- [Quickstart](https://vercel.com/docs/connect/quickstart)
- [Nuxt UI](https://ui.nuxt.com)
