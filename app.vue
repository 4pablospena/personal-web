<script setup lang="ts">
useSeoMeta({
  ogSiteName: 'Pablo Suárez Peña',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="site">
    <a href="#main" class="skip-link mono">saltar al contenido</a>
    <BackgroundFx />
    <SiteCursor />
    <SiteNav />
    <main id="main">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <StackSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.site {
  position: relative;
  isolation: isolate;
}
</style>
