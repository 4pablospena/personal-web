<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner mono">
      <span>© {{ year }} PABLO SUÁREZ PEÑA</span>
      <span class="footer__motto">HAZ QUE FUNCIONE. HAZ QUE PERDURE.</span>
      <span>COMPUESTO EN ARCHIVO &amp; IBM PLEX MONO — NUXT/VUE — ASTURIAS</span>
      <a href="#main" class="footer__top" aria-label="Volver arriba">↑ SUBIR</a>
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

.footer__top {
  border: 1px solid rgba(243, 240, 233, 0.4);
  padding: 0.35rem 0.8rem;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.footer__top:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--ink);
}
</style>
