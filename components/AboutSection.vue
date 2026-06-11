<script setup lang="ts">
const specs = [
  { key: 'MODO', value: 'BUILDER' },
  { key: 'IDIOMAS', value: 'ES / EN' },
  { key: 'FOCO', value: 'FRONTEND + AI_AGENTS' },
  { key: 'ACTUALMENTE', value: 'CONSTRUYENDO Y APRENDIENDO' },
  { key: 'LEMA', value: 'CRAFT > SPEED' }
]
</script>

<template>
  <section id="perfil" class="section">
    <div class="container">
      <div v-reveal class="doc-head">
        <span class="doc-head__id">DOC.01 / PERFIL</span>
        <span class="doc-head__meta">SUJETO: P. SUÁREZ PEÑA</span>
      </div>

      <div class="about">
        <div class="about__text">
          <h2 v-reveal class="section-title">
            Escribo código con calma.<br />
            <span class="outline">Lo entrego con propósito.</span>
          </h2>
          <p v-reveal="80" class="about__p about__p--lead">
            Vengo de un camino donde la atención al detalle no era opción — era el trabajo. Hoy
            aplico esa misma exigencia a cada componente, cada animación y cada API.
          </p>
          <p v-reveal="140" class="about__p">
            Me especializo en construir frontends con <strong>Vue, Nuxt y TypeScript</strong>, y
            exploro la frontera nueva del oficio: <strong>agentes con LLMs</strong> que automatizan
            tareas reales. Las dos cosas convergen — interfaces humanas para sistemas inteligentes.
          </p>
          <p v-reveal="200" class="about__p">
            Si buscas a alguien que entienda el código y el porqué del código,
            <a href="#contacto" class="about__link">hablemos</a>.
          </p>
        </div>

        <aside v-reveal="160" class="about__specs" aria-label="Ficha de especificaciones">
          <div class="about__specs-head mono">ESPECIFICACIONES</div>
          <dl class="about__table mono">
            <div v-for="spec in specs" :key="spec.key" class="about__row">
              <dt>{{ spec.key }}</dt>
              <dd>{{ spec.value }}</dd>
            </div>
          </dl>
          <div class="about__sign display" aria-hidden="true">P.S.P.<span class="accent">.</span></div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: start;
}

.about__p {
  color: var(--muted);
  max-width: 54ch;
  margin-bottom: 1.3rem;
}

.about__p--lead {
  font-size: 1.25rem;
  color: var(--ink);
  font-weight: 500;
}

.about__p strong {
  color: var(--ink);
  font-weight: 700;
}

.about__link {
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
  font-weight: 600;
}

.about__link:hover {
  background: var(--accent);
  color: var(--paper);
}

.about__specs {
  border: 2px solid var(--ink);
}

.about__specs-head {
  background: var(--ink);
  color: var(--paper);
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  padding: 0.55rem 1rem;
}

.about__table {
  font-size: 0.78rem;
}

.about__row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--line);
}

.about__row dt {
  color: var(--muted);
  letter-spacing: 0.12em;
}

.about__row dd {
  text-align: right;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.about__sign {
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  padding: 1.2rem 1rem 0.8rem;
  line-height: 1;
}

@media (max-width: 900px) {
  .about {
    grid-template-columns: 1fr;
  }

  .about__specs {
    max-width: 460px;
  }
}
</style>
