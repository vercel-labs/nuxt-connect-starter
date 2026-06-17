export default defineAppConfig({
  site: {
    name: 'Nuxt Connect Starter',
    title: 'Nuxt + Vercel Connect Starter',
    description:
      'A minimal Nuxt starter for Vercel Connect. Connect GitHub and Linear via OAuth, verify status, and prove each integration with a one-click test. No provider secrets in your env.',
    tagline: 'Nuxt × Vercel Connect',
    repo: 'https://github.com/vercel-labs/nuxt-connect-starter',
    deployUrl:
      'https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvercel-labs%2Fnuxt-connect-starter&env=NUXT_PUBLIC_SITE_URL&envDescription=Optional%20canonical%20URL%20for%20SEO&project-name=nuxt-connect-starter&repository-name=nuxt-connect-starter',
    ogImage: '/og.png',
    siteUrl: 'https://nuxt-connect-starter.labs.vercel.dev',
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
