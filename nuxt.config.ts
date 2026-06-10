export default defineNuxtConfig({
  compatibilityDate: 'latest',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Nuxt + Vercel Connect Starter',
      titleTemplate: '%s',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        {
          name: 'description',
          content:
            'A minimal Nuxt 4 + Vercel Connect starter. Connect GitHub and Linear via OAuth, verify status, and prove each integration with a one-click test.',
        },
        { name: 'theme-color', content: '#00dc82' },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'robots', content: 'index, follow' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
