<script setup lang="ts">
defineProps<{
  href: string
  variant?: 'solid' | 'outline'
  external?: boolean
}>()

const el = ref<HTMLElement | null>(null)

const onMove = (e: PointerEvent) => {
  const node = el.value
  if (!node) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = node.getBoundingClientRect()
  const dx = e.clientX - (rect.left + rect.width / 2)
  const dy = e.clientY - (rect.top + rect.height / 2)
  node.style.transform = `translate(${dx * 0.12}px, ${dy * 0.2}px)`
}

const onLeave = () => {
  if (el.value) el.value.style.transform = ''
}
</script>

<template>
  <a
    ref="el"
    :href="href"
    class="btn mono"
    :class="variant === 'solid' ? 'btn--solid' : 'btn--outline'"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <slot />
  </a>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.95rem 1.8rem;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border: 2px solid var(--ink);
  transition: transform 0.3s var(--ease-out), background 0.18s ease, color 0.18s ease,
    border-color 0.18s ease;
  will-change: transform;
}

.btn--solid {
  background: var(--ink);
  color: var(--paper);
}

.btn--solid:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--ink);
}

.btn--outline {
  background: transparent;
  color: var(--ink);
}

.btn--outline:hover {
  background: var(--ink);
  color: var(--paper);
}
</style>
