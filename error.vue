<script setup lang="ts">
const props = defineProps<{
  error: { statusCode?: number; message?: string }
}>()

const code = computed(() => props.error?.statusCode ?? 500)

useHead({ title: `${props.error?.statusCode ?? 500} — Pablo Suárez Peña` })
</script>

<template>
  <div class="err">
    <div class="container">
      <div class="doc-head">
        <span class="doc-head__id mono">DOC.{{ code }} / INCIDENCIA</span>
        <span class="doc-head__meta mono">ESTADO: NO RESUELTO</span>
      </div>
      <h1 class="err__code display">
        {{ code }}<span class="accent">.</span>
      </h1>
      <p class="err__copy">
        {{ code === 404 ? 'Esta página no existe en el expediente.' : 'Algo ha fallado en el sistema.' }}
      </p>
      <a href="/" class="err__back mono">← VOLVER A PORTADA</a>
    </div>
  </div>
</template>

<style scoped>
.err {
  min-height: 100svh;
  display: flex;
  align-items: center;
}

.err__code {
  font-size: clamp(5rem, 18vw, 12rem);
  line-height: 1;
  margin-bottom: 1.2rem;
}

.err__copy {
  color: var(--muted);
  margin-bottom: 2.4rem;
}

.err__back {
  display: inline-block;
  border: 2px solid var(--ink);
  padding: 0.85rem 1.6rem;
  font-size: 0.8rem;
  letter-spacing: 0.14em;
  transition: background 0.15s ease, color 0.15s ease;
}

.err__back:hover {
  background: var(--ink);
  color: var(--paper);
}
</style>
