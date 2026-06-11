<script setup lang="ts">
type Level = 3 | 2 | 1

const groups: { title: string; caption: string; items: { name: string; level: Level }[] }[] = [
  {
    title: 'A — FRONTEND',
    caption: 'Donde paso la mayor parte del tiempo.',
    items: [
      { name: 'VUE 3', level: 3 },
      { name: 'NUXT 3', level: 3 },
      { name: 'TYPESCRIPT', level: 3 },
      { name: 'CSS MODERNO', level: 3 },
      { name: 'HTML SEMÁNTICO', level: 3 },
      { name: 'PINIA', level: 2 },
      { name: 'VITE', level: 2 },
      { name: 'A11Y', level: 2 }
    ]
  },
  {
    title: 'B — AI / AGENTES',
    caption: 'Agentes, LLMs y todo lo que ayuda al humano.',
    items: [
      { name: 'OPENAI API', level: 2 },
      { name: 'ANTHROPIC API', level: 2 },
      { name: 'TOOL CALLING', level: 2 },
      { name: 'PROMPT ENGINEERING', level: 2 },
      { name: 'AGENTS', level: 2 },
      { name: 'RAG', level: 1 },
      { name: 'EMBEDDINGS', level: 1 }
    ]
  },
  {
    title: 'C — BACKEND',
    caption: 'Lo suficiente para no depender de nadie.',
    items: [
      { name: 'GIT', level: 3 },
      { name: 'NODE.JS', level: 2 },
      { name: 'NITRO', level: 2 },
      { name: 'REST', level: 2 },
      { name: 'PYTHON', level: 1 },
      { name: 'POSTGRESQL', level: 1 },
      { name: 'DOCKER', level: 1 }
    ]
  }
]

const levelLabel: Record<Level, string> = {
  3: 'NÚCLEO',
  2: 'FLUIDO',
  1: 'FAMILIAR'
}
</script>

<template>
  <section id="inventario" class="section">
    <div class="container">
      <div v-reveal class="doc-head">
        <span class="doc-head__id">DOC.04 / INVENTARIO</span>
        <span class="doc-head__meta">ESCALA: ■■■ NÚCLEO · ■■□ FLUIDO · ■□□ FAMILIAR</span>
      </div>

      <h2 v-reveal class="section-title">
        Lo que uso a diario. <span class="outline">Lo que estoy explorando.</span>
      </h2>

      <div class="inv">
        <div v-for="(group, i) in groups" :key="group.title" v-reveal="i * 90" class="inv__group">
          <header class="inv__head">
            <h3 class="inv__title mono">{{ group.title }}</h3>
            <p class="inv__caption">{{ group.caption }}</p>
          </header>
          <ul class="inv__list mono">
            <li v-for="item in group.items" :key="item.name" class="inv__item">
              <span class="inv__name">{{ item.name }}</span>
              <span class="inv__level" :aria-label="levelLabel[item.level]">
                <i v-for="n in 3" :key="n" :class="{ 'inv__cell--on': n <= item.level }" class="inv__cell" />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.inv {
  display: grid;
  /* 3 columnas fijas: evita celdas huérfanas en anchos intermedios */
  grid-template-columns: repeat(3, 1fr);
  border-top: 2px solid var(--line-strong);
  border-left: 2px solid var(--line-strong);
}

@media (max-width: 980px) {
  .inv {
    grid-template-columns: 1fr;
  }
}

.inv__group {
  border-right: 2px solid var(--line-strong);
  border-bottom: 2px solid var(--line-strong);
}

.inv__head {
  padding: 1.1rem 1.2rem;
  border-bottom: 1px solid var(--line);
}

.inv__title {
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  color: var(--accent);
  margin-bottom: 0.3rem;
}

.inv__caption {
  font-size: 0.85rem;
  color: var(--muted);
}

.inv__list {
  list-style: none;
  padding: 0.6rem 0;
}

.inv__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 1.2rem;
  font-size: 0.76rem;
  letter-spacing: 0.1em;
}

.inv__item:hover {
  background: var(--ink);
  color: var(--paper);
}

.inv__level {
  display: inline-flex;
  gap: 4px;
}

.inv__cell {
  width: 12px;
  height: 12px;
  border: 1px solid currentColor;
}

.inv__cell--on {
  background: var(--accent);
  border-color: var(--accent);
}
</style>
