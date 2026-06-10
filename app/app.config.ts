export default defineAppConfig({
  site: {
    name: 'Nuxt Connect Starter',
    title: 'Nuxt + Vercel Connect Starter',
    description:
      'A minimal Nuxt 4 starter for Vercel Connect. Connect GitHub and Linear via OAuth, verify status, and prove each integration with a one-click test — no provider secrets in your env.',
    tagline: 'Nuxt × Vercel Connect',
    repo: 'https://github.com/vercel-labs/nuxt-connect-starter',
    twitter: '@vercel',
  },
  ui: {
    colors: {
      primary: 'green',
      neutral: 'neutral',
    },
    button: {
      slots: {
        base: 'active:translate-y-px transition-transform duration-200',
      },
      defaultVariants: {
        size: 'sm',
      },
    },
  },
})
