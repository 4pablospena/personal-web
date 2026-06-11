<script setup lang="ts">
const enabled = ref(false)
const hRef = ref<HTMLElement | null>(null)
const vRef = ref<HTMLElement | null>(null)
const labelRef = ref<HTMLElement | null>(null)

onMounted(() => {
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return
  enabled.value = true

  let x = -100
  let y = -100
  let hovering = false
  let raf = 0

  const onMove = (e: PointerEvent) => {
    x = e.clientX
    y = e.clientY
    const target = e.target as HTMLElement | null
    hovering = !!target?.closest('a, button, [data-cursor]')
  }

  const tick = () => {
    if (hRef.value) hRef.value.style.transform = `translateY(${y}px)`
    if (vRef.value) vRef.value.style.transform = `translateX(${x}px)`
    if (labelRef.value) {
      labelRef.value.style.transform = `translate(${x + 14}px, ${y + 14}px)`
      labelRef.value.textContent = hovering ? '[ ACCIÓN ]' : `X:${Math.round(x)} Y:${Math.round(y)}`
      labelRef.value.style.color = hovering ? 'var(--accent)' : ''
    }
    raf = requestAnimationFrame(tick)
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  raf = requestAnimationFrame(tick)

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onMove)
  })
})
</script>

<template>
  <div v-if="enabled" class="xhair" aria-hidden="true">
    <div ref="hRef" class="xhair__h" />
    <div ref="vRef" class="xhair__v" />
    <div ref="labelRef" class="xhair__label mono" />
  </div>
</template>

<style scoped>
.xhair {
  position: fixed;
  inset: 0;
  z-index: 80;
  pointer-events: none;
}

.xhair__h,
.xhair__v {
  position: absolute;
  background: rgba(var(--ink-rgb), 0.22);
}

.xhair__h {
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
}

.xhair__v {
  top: 0;
  bottom: 0;
  left: 0;
  width: 1px;
}

.xhair__label {
  position: absolute;
  top: 0;
  left: 0;
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  color: var(--muted);
  white-space: nowrap;
}
</style>
