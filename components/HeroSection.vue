<script setup lang="ts">
const { scramble } = useScramble()

const line1 = ref<HTMLElement | null>(null)
const line2 = ref<HTMLElement | null>(null)
const line3 = ref<HTMLElement | null>(null)
const subRef = ref<HTMLElement | null>(null)

const localTime = ref('--:--:--')

onMounted(() => {
  setTimeout(() => scramble(line1.value, 'PABLO', 700), 100)
  setTimeout(() => scramble(line2.value, 'SUÁREZ', 800), 280)
  setTimeout(() => scramble(line3.value, 'PEÑA', 700), 460)
  setTimeout(() => scramble(subRef.value, 'PRODUCT ENGINEER — INTERFACES & AGENTES', 900), 700)

  const formatter = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Europe/Madrid'
  })
  const update = () => {
    localTime.value = formatter.format(new Date())
  }
  update()
  const interval = setInterval(update, 1000)
  onBeforeUnmount(() => clearInterval(interval))
})

const marquee = Array(4).fill(
  'DISPONIBLE PARA PROYECTOS CON DETALLE — VUE · NUXT · TYPESCRIPT · AGENTES LLM — '
)
</script>

<template>
  <section class="hero">
    <div class="container">
      <div class="hero__meta mono">
        <span class="hero__meta-id">DOC.00 / PORTADA</span>
        <span>REV.2026.06</span>
        <span>OVIEDO · 43.36°N 5.84°W</span>
        <span class="hero__meta-time">{{ localTime }} UTC+1</span>
      </div>

      <h1 class="hero__title display">
        <span ref="line1" class="hero__line">PABLO</span>
        <span ref="line2" class="hero__line hero__line--outline">SUÁREZ</span>
        <span class="hero__row">
          <span ref="line3" class="hero__line">PEÑA</span>
          <span class="hero__reg accent" aria-hidden="true">®</span>
          <svg class="hero__stamp" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path
                id="stamp-circle"
                d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
              />
            </defs>
            <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" stroke-width="2" />
            <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" stroke-width="1" />
            <g class="hero__stamp-spin">
              <text class="hero__stamp-text">
                <textPath href="#stamp-circle">
                  AGENTIZANDO PROCESOS · DISEÑANDO FUTURO ·&#160;
                </textPath>
              </text>
            </g>
          </svg>
        </span>
      </h1>

      <p ref="subRef" class="hero__sub mono">PRODUCT ENGINEER — INTERFACES &amp; AGENTES</p>

      <div class="hero__grid">
        <p class="hero__intro">
          Construyo frontends con <strong>Vue, Nuxt y TypeScript</strong> y agentes con
          <strong>LLMs</strong> que automatizan trabajo real. Interfaces humanas para sistemas
          inteligentes — con la exigencia de quien sabe que el detalle es el trabajo.
        </p>
        <div class="hero__actions">
          <MagneticLink href="#proyectos" variant="solid">VER PROYECTOS ↓</MagneticLink>
          <MagneticLink href="#contacto">CONTACTO →</MagneticLink>
        </div>
      </div>
    </div>

    <div class="hero__marquee" aria-hidden="true">
      <div class="hero__marquee-track mono">
        <span v-for="(chunk, i) in marquee" :key="i">{{ chunk }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-top: 7rem;
}

.hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 2.2rem;
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  color: var(--muted);
  border-top: 2px solid var(--line-strong);
  padding-top: 0.6rem;
  margin-bottom: clamp(2rem, 6vh, 4rem);
}

.hero__meta-id {
  color: var(--accent);
}

.hero__meta-time {
  margin-left: auto;
}

.hero__title {
  font-size: clamp(3.2rem, 12vw, 9.5rem);
  margin-bottom: 1.6rem;
}

.hero__line {
  display: block;
}

.hero__line--outline {
  color: transparent;
  -webkit-text-stroke: clamp(2px, 0.35vw, 4px) var(--ink);
}

.hero__row {
  display: flex;
  align-items: flex-start;
  gap: clamp(1rem, 3vw, 2.5rem);
}

.hero__reg {
  font-size: 0.22em;
  margin-top: 0.18em;
}

.hero__stamp {
  width: clamp(80px, 11vw, 130px);
  height: auto;
  margin-left: auto;
  align-self: center;
  color: var(--ink);
  flex-shrink: 0;
}

.hero__stamp-spin {
  transform-origin: 60px 60px;
  animation: spin 22s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.hero__stamp-text {
  font-family: var(--font-mono);
  font-size: 11.5px;
  letter-spacing: 0.18em;
  fill: var(--ink);
}

.hero__sub {
  font-size: clamp(0.78rem, 1.6vw, 1rem);
  letter-spacing: 0.22em;
  color: var(--accent);
  margin-bottom: clamp(2rem, 5vh, 3.2rem);
  min-height: 1.5em;
}

.hero__grid {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2.5rem;
  flex-wrap: wrap;
  margin-bottom: clamp(2.5rem, 6vh, 4rem);
}

.hero__intro {
  max-width: 46ch;
  font-size: 1.05rem;
  color: var(--muted);
}

.hero__intro strong {
  color: var(--ink);
  font-weight: 700;
}

.hero__actions {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
}

.hero__marquee {
  background: var(--ink);
  color: var(--paper);
  overflow: hidden;
  padding-block: 0.7rem;
  border-top: 2px solid var(--ink);
}

.hero__marquee-track {
  display: flex;
  width: max-content;
  white-space: nowrap;
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  animation: marquee 28s linear infinite;
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

.hero__marquee:hover .hero__marquee-track {
  animation-play-state: paused;
}
</style>
