// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false,

  runtimeConfig: {
    public: {
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Lab 8 - Nuxt.js',
      deployPlatform: process.env.NUXT_PUBLIC_DEPLOY_PLATFORM || 'Netlify'
    }
  },

  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    '~/assets/css/taste.css'
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'vi'
      },
      title: 'Lab 8 — Nuxt.js Framework & Triển khai Netlify',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Thực hành Lab 8 Nuxt.js: cấu trúc Pages routing, so sánh SSR/CSR với Vue.js, lợi ích cốt lõi và triển khai lên Netlify qua GitHub.'
        },
        { name: 'theme-color', content: '#0d060b' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&display=swap'
        }
      ],
      script: [
        {
          innerHTML: "document.documentElement.classList.add('js')",
          tagPosition: 'head'
        }
      ]
    }
  }
})
