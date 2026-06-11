<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner mono">
      <span>© {{ year }} PABLO SUÁREZ PEÑA</span>
      <span class="footer__motto">HAZ QUE FUNCIONE. HAZ QUE PERDURE.</span>
      <span>COMPUESTO EN ARCHIVO &amp; IBM PLEX MONO — NUXT/VUE — ASTURIAS</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 2px solid var(--line-strong);
  background: var(--ink);
  color: var(--paper);
  padding-block: 1.4rem;
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 2rem;
  flex-wrap: wrap;
  font-size: 0.66rem;
  letter-spacing: 0.16em;
}

.footer__motto {
  color: var(--accent);
}
</style>
