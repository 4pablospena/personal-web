const CHARS = '█▓▒░ABCDEFGHIKLMNOPQRSTUVWXYZ0123456789<>/#%&@'

export const useScramble = () => {
  const timers = new Set<ReturnType<typeof setInterval>>()

  const scramble = (el: HTMLElement | null, finalText: string, duration = 900) => {
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = finalText
      return
    }
    const fps = 30
    const frames = Math.max(1, Math.round(duration / (1000 / fps)))
    let frame = 0
    const timer = setInterval(() => {
      frame++
      const settled = Math.floor((finalText.length * frame) / frames)
      let out = finalText.slice(0, settled)
      for (let i = settled; i < finalText.length; i++) {
        out += finalText[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]
      }
      el.textContent = out
      if (frame >= frames) {
        el.textContent = finalText
        clearInterval(timer)
        timers.delete(timer)
      }
    }, 1000 / fps)
    timers.add(timer)
  }

  onBeforeUnmount(() => {
    timers.forEach((t) => clearInterval(t))
    timers.clear()
  })

  return { scramble }
}
