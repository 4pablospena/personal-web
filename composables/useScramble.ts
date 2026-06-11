// Solo glifos que Archivo cubre con anchos parecidos: evita "tofu"
// y saltos de layout durante el decode.
const CHARS = 'ABCDEFGHIKLMNOPQRSTUVWXYZ0123456789'

export const useScramble = () => {
  const timers = new Set<ReturnType<typeof setInterval>>()

  const scramble = (el: HTMLElement | null, finalText: string, duration = 900) => {
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = finalText
      return
    }
    // Progreso por tiempo real (no por frames): si el navegador acelera o
    // ralentiza los timers (pestaña oculta), la animación termina igual.
    const start = performance.now()
    const timer = setInterval(() => {
      const progress = Math.min(1, (performance.now() - start) / duration)
      const settled = Math.floor(finalText.length * progress)
      let out = finalText.slice(0, settled)
      for (let i = settled; i < finalText.length; i++) {
        out += finalText[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]
      }
      el.textContent = out
      if (progress >= 1) {
        el.textContent = finalText
        clearInterval(timer)
        timers.delete(timer)
      }
    }, 1000 / 30)
    timers.add(timer)
  }

  onBeforeUnmount(() => {
    timers.forEach((t) => clearInterval(t))
    timers.clear()
  })

  return { scramble }
}
