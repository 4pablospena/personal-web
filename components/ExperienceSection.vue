<script setup lang="ts">
const roles = [
  {
    year: '25→',
    period: '2025 — ACTUALIDAD',
    company: 'RESIZES',
    role: 'PRODUCT ENGINEER · FULL-STACK',
    summary:
      'Automatizando y agentizando el software moderno. Integración de herramientas e IA para acelerar tareas operativas del equipo.',
    stack: 'VUE 3 / NUXT 3 / TYPESCRIPT / NODE / LLMS',
    active: true
  },
  {
    year: '24',
    period: '2024 — 2025',
    company: 'FÚTBOL EMOTION',
    role: 'FLOOR MANAGER',
    summary:
      'Gestión eficiente de equipos, atención al público y resolución de incidencias en tiempo real.',
    stack: null,
    active: false
  },
  {
    year: '23',
    period: '2023 — 2024',
    company: 'DECATHLON',
    role: 'VENDEDOR DEPORTIVO',
    summary: 'Venta de productos deportivos y soluciones tecnológicas a clientes del sector.',
    stack: null,
    active: false
  }
]
</script>

<template>
  <section id="trayectoria" class="section">
    <div class="container">
      <div v-reveal class="doc-head">
        <span class="doc-head__id">DOC.02 / TRAYECTORIA</span>
        <span class="doc-head__meta">ORDEN: CRONOLÓGICO INVERSO</span>
      </div>

      <h2 v-reveal class="section-title">
        Una línea de tiempo breve, <span class="outline">a propósito.</span>
      </h2>

      <ol class="xp">
        <li
          v-for="(item, i) in roles"
          :key="item.company"
          v-reveal="i * 90"
          class="xp__row"
          :class="{ 'xp__row--active': item.active }"
        >
          <span class="xp__year display">{{ item.year }}</span>
          <div class="xp__body">
            <div class="xp__head mono">
              <span>{{ item.period }}</span>
              <span v-if="item.active" class="xp__badge">EN CURSO</span>
            </div>
            <h3 class="xp__company display">{{ item.company }}</h3>
            <p class="xp__role mono">{{ item.role }}</p>
            <p class="xp__summary">{{ item.summary }}</p>
            <p v-if="item.stack" class="xp__stack mono">{{ item.stack }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.xp {
  list-style: none;
  padding: 0;
  border-top: 2px solid var(--line-strong);
}

.xp__row {
  display: grid;
  grid-template-columns: minmax(90px, 0.25fr) 1fr;
  gap: clamp(1.2rem, 4vw, 3rem);
  padding: clamp(1.6rem, 4vh, 2.6rem) 0.8rem;
  border-bottom: 2px solid var(--line-strong);
  transition: background 0.18s ease, color 0.18s ease;
}

.xp__row:hover {
  background: var(--ink);
  color: var(--paper);
}

.xp__row:hover .xp__head,
.xp__row:hover .xp__summary,
.xp__row:hover .xp__stack {
  color: rgba(var(--paper-rgb), 0.7);
}

.xp__row:hover .xp__role {
  color: var(--accent);
}

.xp__year {
  font-size: clamp(2rem, 4.6vw, 3.4rem);
  color: transparent;
  -webkit-text-stroke: 2px currentColor;
  line-height: 1;
}

.xp__row--active .xp__year {
  color: var(--accent);
  -webkit-text-stroke: 0;
}

.xp__head {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 0.5rem;
}

.xp__badge {
  background: var(--accent);
  color: var(--ink);
  font-weight: 600;
  padding: 0.12rem 0.55rem;
  letter-spacing: 0.14em;
}

.xp__company {
  font-size: clamp(1.5rem, 3.2vw, 2.3rem);
}

.xp__role {
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  color: var(--accent);
  margin: 0.4rem 0 0.8rem;
}

.xp__summary {
  color: var(--muted);
  max-width: 62ch;
  transition: color 0.18s ease;
}

.xp__stack {
  margin-top: 0.9rem;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  color: var(--muted);
}

@media (max-width: 640px) {
  .xp__row {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
}
</style>
