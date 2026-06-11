<template>
  <div class="frame" aria-hidden="true">
    <div class="frame__cols">
      <span v-for="n in 5" :key="n" class="frame__col" />
    </div>
    <div class="frame__ruler frame__ruler--top" />
    <div class="frame__ruler frame__ruler--bottom" />
    <div class="frame__noise" />
  </div>
</template>

<style scoped>
.frame {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.frame__cols {
  position: absolute;
  inset: 0;
  width: min(var(--container), 100% - var(--gutter) * 2);
  margin-inline: auto;
  display: flex;
  justify-content: space-between;
}

.frame__col {
  width: 1px;
  height: 100%;
  background: rgba(var(--ink-rgb), 0.06);
}

.frame__ruler {
  position: absolute;
  left: 0;
  right: 0;
  height: 8px;
  background-image: repeating-linear-gradient(
    90deg,
    rgba(var(--ink-rgb), 0.35) 0,
    rgba(var(--ink-rgb), 0.35) 1px,
    transparent 1px,
    transparent 10px
  );
}

.frame__ruler--top {
  top: 0;
}

.frame__ruler--bottom {
  bottom: 0;
  transform: scaleY(-1);
}

.frame__noise {
  position: absolute;
  inset: 0;
  opacity: 0.55;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.025 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
</style>
