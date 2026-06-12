<script setup lang="ts">
const projects = [
  {
    index: 'P—01',
    title: 'AGENT ACTION FIREWALL',
    tagline: 'SEGURIDAD · RUNTIME DE AGENTES',
    description:
      'Capa de intercepción runtime entre cualquier agente IA y los sistemas que manipula. Inspecciona, clasifica y autoriza cada acción antes de ejecutarse — evitando bucles infinitos, spam automatizado y acciones irreversibles no autorizadas.',
    meta: 'TYPESCRIPT / NODE / SLACK API — LIC. MIT — EST. PRE-ALPHA',
    repo: 'https://github.com/4pablospena/agentic-action-firewall',
    live: null
  },
  {
    index: 'P—02',
    title: 'BUILD/YOUR/AGENTS',
    tagline: 'SPEC OPEN-SOURCE · AGENTES PERSONALES',
    description:
      'Una spec abierta de agentes personales en siete markdowns — legible por humanos, ejecutable por modelos. Sitio Nuxt con configurador interactivo, blog, changelog y herramientas client-side de validación y export.',
    meta: 'VUE 3 / NUXT 3 / MARKDOWN — DESPLEGADO EN VERCEL',
    repo: 'https://github.com/4pablospena/build-your-agents',
    live: 'https://build-your-agents.vercel.app'
  }
]
</script>

<template>
  <section id="proyectos" class="section">
    <div class="container">
      <div v-reveal class="doc-head">
        <span class="doc-head__id">DOC.03 / PROYECTOS</span>
        <span class="doc-head__meta">SELECCIÓN: 2 PIEZAS</span>
      </div>

      <h2 v-reveal class="section-title">
        Piezas que dicen más <span class="outline">que un currículum.</span>
      </h2>

      <div class="works">
        <article
          v-for="(project, i) in projects"
          :key="project.title"
          v-reveal="i * 100"
          class="work"
        >
          <div class="work__top mono">
            <span class="work__index accent">{{ project.index }}</span>
            <span class="work__tagline">{{ project.tagline }}</span>
          </div>
          <h3 class="work__title display">{{ project.title }}</h3>
          <p class="work__description">{{ project.description }}</p>
          <p class="work__meta mono">{{ project.meta }}</p>
          <div class="work__links mono">
            <a :href="project.repo" target="_blank" rel="noopener noreferrer" class="work__link">
              CÓDIGO ↗
            </a>
            <a
              v-if="project.live"
              :href="project.live"
              target="_blank"
              rel="noopener noreferrer"
              class="work__link work__link--live"
            >
              EN VIVO ↗
            </a>
          </div>
        </article>

        <a
          v-reveal
          href="https://github.com/4pablospena"
          target="_blank"
          rel="noopener noreferrer"
          class="works__all mono"
        >
          <span>ARCHIVO COMPLETO — GITHUB.COM/4PABLOSPENA</span>
          <span class="works__all-arrow">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.works {
  border-top: 2px solid var(--line-strong);
}

.work {
  padding: clamp(1.8rem, 5vh, 3rem) 0.8rem;
  border-bottom: 2px solid var(--line-strong);
  transition: background 0.18s ease, color 0.18s ease;
}

.work:hover {
  background: var(--ink);
  color: var(--paper);
}

.work:hover .work__description,
.work:hover .work__meta,
.work:hover .work__tagline {
  color: rgba(var(--paper-rgb), 0.7);
}

.work:hover .work__link {
  border-color: var(--paper);
  color: var(--paper);
}

.work:hover .work__link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--ink);
}

.work__top {
  display: flex;
  align-items: baseline;
  gap: 1.6rem;
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  margin-bottom: 0.9rem;
}

.work__tagline {
  color: var(--muted);
  transition: color 0.18s ease;
}

.work__title {
  font-size: clamp(1.7rem, 4.4vw, 3.2rem);
  margin-bottom: 1.1rem;
}

.work__description {
  color: var(--muted);
  max-width: 68ch;
  margin-bottom: 1.2rem;
  transition: color 0.18s ease;
}

.work__meta {
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 1.6rem;
  transition: color 0.18s ease;
}

.work__links {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
}

.work__link {
  border: 2px solid var(--ink);
  padding: 0.55rem 1.1rem;
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  font-weight: 500;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.work__link:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--ink);
}

.works__all {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.4rem 0.8rem;
  border-bottom: 2px solid var(--line-strong);
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  transition: background 0.18s ease, color 0.18s ease;
}

.works__all:hover {
  background: var(--accent);
  color: var(--ink);
}

.works__all-arrow {
  font-size: 1.4rem;
}
</style>
