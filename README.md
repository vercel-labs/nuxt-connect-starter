<p align="center">
  <img src="./public/banner.png" width="100%" alt="Nuxt + Vercel Connect Starter" />
</p>

# Nuxt + Vercel Connect Starter

[![CI](https://img.shields.io/github/actions/workflow/status/vercel-labs/nuxt-connect-starter/ci.yml?branch=main&color=black)](https://github.com/vercel-labs/nuxt-connect-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/vercel-labs/nuxt-connect-starter?color=black)](https://github.com/vercel-labs/nuxt-connect-starter/blob/main/LICENSE)
[![Nuxt](https://img.shields.io/badge/Nuxt-black?logo=nuxt.js&logoColor=00DC82)](https://nuxt.com)

Minimal **Integrations Hub** starter built with **Nuxt** and [Vercel Connect](https://vercel.com/docs/connect). Connect third-party tools via OAuth, see their status, and verify each integration with a one-click test. No provider secrets in your environment.

Includes **GitHub** and **Linear** out of the box.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvercel-labs%2Fnuxt-connect-starter&env=NUXT_PUBLIC_SITE_URL&envDescription=Optional%20canonical%20URL%20for%20SEO&project-name=nuxt-connect-starter&repository-name=nuxt-connect-starter)

Deploy to Vercel, then attach your Connectors in the project settings or via the CLI (see [Setup](#setup) below).

## Use this template

```bash
npx giget@latest gh:vercel-labs/nuxt-connect-starter my-connect-app
cd my-connect-app
pnpm install
```

Or clone directly:

```bash
git clone https://github.com/vercel-labs/nuxt-connect-starter.git
cd nuxt-connect-starter
pnpm install
```

## Prerequisites

- A [Vercel account](https://vercel.com)
- The [Vercel CLI](https://vercel.com/docs/cli)
- Node.js 22+
- pnpm

## Setup

```bash
vercel link
vercel env pull
```

Create and attach the two connectors:

```bash
# Linear (Custom OAuth). UID is mcp.linear.app/<name>
vercel connect create mcp.linear.app --name linear
vercel connect attach mcp.linear.app/linear

# GitHub: create the managed connector in the Vercel dashboard, then attach
vercel connect attach github/nuxt-connect-starter
```

Run `vercel connect list` to confirm connector UIDs, then update the `connector` field in [`server/connectors.ts`](server/connectors.ts) if yours differ:

```ts
connector: 'github/nuxt-connect-starter',  // GitHub
connector: 'mcp.linear.app/linear',        // Linear
```

Optional canonical URL in production:

```bash
NUXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

Start the dev server:

```bash
pnpm dev
```

Open the hub, click **Connect** on each card, then **Test** to verify the integration works.

## What's inside

| Area | Description |
| --- | --- |
| Integrations hub | Connect, status, test, and revoke for each connector |
| Config registry | One entry in `server/connectors.ts` = one card in the UI |
| Connect wrapper | `@vercel/connect` helpers in `server/utils/connect.ts` |
| Demo user id | Anonymous cookie in `server/utils/user.ts` (swap for real auth) |

## Architecture

```
app/
├── pages/index.vue
├── composables/          # useConnectors, useConnector, useSite
├── components/           # ConnectorCard, BrandMark, HowItWorks, ...
└── utils/connector.ts

shared/
├── types/connector.ts
└── utils/status.ts

server/
├── connectors.ts         # registry
├── api/                  # connectors, connect, revoke, test
└── utils/                # connect wrapper, user cookie, linear-mcp
```

## Adding a connector

1. Create and attach the connector with `vercel connect create` / `vercel connect attach`
2. Append one object to [`server/connectors.ts`](server/connectors.ts) with the correct `connector` UID and a `test.run()` function

The UI and API routes iterate the registry automatically.

## Using connections in a real app

Connections **persist in Vercel Connect**. Your app only needs a stable user id to mint fresh tokens at runtime. You do not store OAuth refresh tokens in your database.

```
User connects → Connect stores the grant keyed by (connector, subject.id)
Later → getToken() returns a short-lived token (refresh is automatic)
```

Replace the anonymous cookie in [`server/utils/user.ts`](server/utils/user.ts) with your authenticated user id, then reuse the pattern from [`server/api/test.post.ts`](server/api/test.post.ts):

```ts
const token = await mintUserToken(connector, userId, status.installationId)
await createLinearIssue(token, body)
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for local development and [SECURITY.md](SECURITY.md) for vulnerability reporting.

## Links

- [Vercel Connect docs](https://vercel.com/docs/connect)
- [Connect quickstart](https://vercel.com/docs/connect/quickstart)
- [Nuxt UI](https://ui.nuxt.com)

## License

Published under the [MIT](https://github.com/vercel-labs/nuxt-connect-starter/blob/main/LICENSE) license.

Made by [@HugoRCD](https://github.com/HugoRCD) and [contributors](https://github.com/vercel-labs/nuxt-connect-starter/graphs/contributors).
