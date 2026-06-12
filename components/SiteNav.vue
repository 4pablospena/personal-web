<script setup lang="ts">
const links = [
  { id: 'perfil', label: 'PERFIL', index: '01' },
  { id: 'trayectoria', label: 'TRAYECTORIA', index: '02' },
  { id: 'proyectos', label: 'PROYECTOS', index: '03' },
  { id: 'inventario', label: 'INVENTARIO', index: '04' },
  { id: 'contacto', label: 'CONTACTO', index: '05' }
]

const progress = ref(0)
const active = ref('')

onMounted(() => {
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? window.scrollY / max : 0
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id
      }
    },
    { rootMargin: '-30% 0px -60% 0px' }
  )
  // La nav se monta antes que las secciones: esperar a que exista el resto del árbol.
  nextTick(() => {
    for (const link of links) {
      const el = document.getElementById(link.id)
      if (el) spy.observe(el)
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    spy.disconnect()
  })
})
</script>

<template>
  <header class="nav">
    <div class="container nav__inner mono">
      <a href="#main" class="nav__brand" aria-label="Inicio">
        PSP<span class="accent">—</span>2026
      </a>
      <span class="nav__doc">FICHA TÉCNICA / PRODUCT ENGINEER</span>
      <nav class="nav__links" aria-label="Secciones">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav__link"
          :class="{ 'nav__link--active': active === link.id }"
          :aria-current="active === link.id ? 'location' : undefined"
        >
          <span class="nav__link-index">[{{ link.index }}]</span>
          <span class="nav__link-label">{{ link.label }}</span>
        </a>
      </nav>
    </div>
    <div class="nav__progress" :style="{ transform: `scaleX(${progress})` }" />
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: var(--paper);
  border-bottom: 2px solid var(--line-strong);
}

.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 0.95rem;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
}

.nav__brand {
  font-weight: 600;
  white-space: nowrap;
}

.nav__doc {
  color: var(--muted);
  white-space: nowrap;
}

.nav__links {
  display: flex;
  gap: clamp(0.8rem, 2vw, 1.5rem);
  overflow-x: auto;
  scrollbar-width: none;
}

.nav__links::-webkit-scrollbar {
  display: none;
}

.nav__link {
  white-space: nowrap;
  transition: color 0.2s ease;
}

.nav__link:hover {
  color: var(--accent);
}

.nav__link--active {
  color: var(--accent);
  font-weight: 600;
}

.nav__link-index {
  color: var(--accent);
  margin-right: 0.3em;
}

.nav__progress {
  height: 3px;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
}

@media (max-width: 920px) {
  .nav__doc {
    display: none;
  }
}

@media (max-width: 560px) {
  .nav__link-label {
    display: none;
  }
}
</style>
