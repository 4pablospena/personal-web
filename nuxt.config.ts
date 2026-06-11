export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'Pablo Suárez Peña — Product Engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Pablo Suárez Peña. Product Engineer especializado en Vue, Nuxt, TypeScript y agentes con LLMs que automatizan trabajo real.'
        },
        { name: 'theme-color', content: '#f3f0e9' },
        { property: 'og:title', content: 'Pablo Suárez Peña — Product Engineer' },
        {
          property: 'og:description',
          content: 'Agentizando procesos, diseñando futuro. Vue · Nuxt · TypeScript · Agentes.'
        },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap'
        }
      ]
    }
  }
})
