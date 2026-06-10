# Contributing

Thanks for your interest in this starter!

## Development

```bash
pnpm install
vercel link
vercel env pull
pnpm dev
```

Before opening a pull request:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/) in PR titles (e.g. `feat: add Notion connector example`).
- Keep changes focused. This is a minimal template: prefer small, copy-paste-friendly diffs.
- Update the README when setup steps or architecture change.

## Connectors and secrets

- Do not commit `.env.local` or provider credentials.
- Hardcode connector UIDs in [`server/connectors.ts`](server/connectors.ts) and document the matching `vercel connect` commands in the README.

## Questions

Open a [question issue](https://github.com/vercel-labs/nuxt-connect-starter/issues/new?template=question.yml) or a GitHub Discussion if you need help adapting the template.
