<script setup lang="ts">
useSeoMeta({
  ogSiteName: 'Pablo Suárez Peña',
  ogLocale: 'es_ES',
  twitterCard: 'summary_large_image'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Pablo Suárez Peña',
        jobTitle: 'Product Engineer',
        address: { '@type': 'PostalAddress', addressLocality: 'Oviedo', addressCountry: 'ES' },
        email: 'mailto:4pablosuarezpena@gmail.com',
        sameAs: [
          'https://github.com/4pablospena',
          'https://www.linkedin.com/in/pablospena/'
        ],
        knowsAbout: ['Vue', 'Nuxt', 'TypeScript', 'LLM agents', 'Frontend engineering']
      })
    }
  ]
})
</script>

<template>
  <div class="site">
    <a href="#main" class="skip-link mono">saltar al contenido</a>
    <BackgroundFx />
    <SiteCursor />
    <SiteNav />
    <NuxtPage />
    <SiteFooter />
  </div>
</template>

<style scoped>
.site {
  position: relative;
  isolation: isolate;
}
</style>
