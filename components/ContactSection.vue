<script setup lang="ts">
const EMAIL = '4pablosuarezpena@gmail.com'
const copied = ref(false)

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${EMAIL}`
  }
}

const socials = [
  { label: 'GITHUB', href: 'https://github.com/4pablospena', handle: '@4pablospena' },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/pablospena/', handle: 'in/pablospena' }
]
</script>

<template>
  <section id="contacto" class="section">
    <div class="container">
      <div v-reveal class="doc-head">
        <span class="doc-head__id">DOC.05 / CONTACTO</span>
        <span class="doc-head__meta">CANAL PREFERENTE: EMAIL</span>
      </div>

      <h2 v-reveal class="contact__title display">
        ¿HABLAMOS<span class="outline">?</span>
      </h2>

      <p v-reveal="80" class="contact__copy">
        Trabajo en proyectos donde el cuidado importa: productos con identidad, equipos pequeños,
        ideas claras. Si crees que encajamos, escríbeme.
      </p>

      <button
        v-reveal="140"
        class="contact__email mono"
        data-cursor
        :aria-label="copied ? 'Email copiado' : 'Copiar email al portapapeles'"
        @click="copyEmail"
      >
        <span class="contact__email-addr">{{ EMAIL }}</span>
        <span class="contact__email-action">{{ copied ? '■ COPIADO' : 'COPIAR ⧉' }}</span>
      </button>

      <ul v-reveal="200" class="contact__socials">
        <li v-for="social in socials" :key="social.label">
          <a :href="social.href" target="_blank" rel="noopener noreferrer" class="contact__social mono">
            <span>{{ social.label }}</span>
            <span class="contact__social-handle">{{ social.handle }}</span>
            <span class="contact__social-arrow">↗</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.contact__title {
  font-size: clamp(2.2rem, 7vw, 6rem);
  margin-bottom: 1.8rem;
}

.contact__copy {
  max-width: 46ch;
  color: var(--muted);
  margin-bottom: 2.6rem;
}

.contact__email {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  width: 100%;
  text-align: left;
  border: 2px solid var(--ink);
  padding: 1.3rem 1.4rem;
  margin-bottom: 2rem;
  font-size: clamp(0.9rem, 2.6vw, 1.4rem);
  letter-spacing: 0.06em;
  font-weight: 500;
  transition: background 0.15s ease, color 0.15s ease;
}

.contact__email:hover {
  background: var(--ink);
  color: var(--paper);
}

.contact__email-action {
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  color: var(--accent);
  transition: color 0.15s ease;
}

.contact__email:hover .contact__email-action {
  color: var(--accent);
}

.contact__socials {
  list-style: none;
  padding: 0;
}

.contact__social {
  display: flex;
  align-items: baseline;
  gap: 1.4rem;
  padding: 0.95rem 0.4rem;
  border-bottom: 1px solid var(--line);
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  transition: background 0.15s ease, color 0.15s ease, padding-left 0.2s var(--ease-out);
}

.contact__social:hover {
  background: var(--ink);
  color: var(--paper);
  padding-left: 1rem;
}

.contact__social-handle {
  color: var(--muted);
}

.contact__social:hover .contact__social-handle {
  color: var(--accent);
}

.contact__social-arrow {
  margin-left: auto;
}
</style>
