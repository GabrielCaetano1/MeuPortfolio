import { useEffect, useState } from 'react'

const MOBILE_QUERY = '(max-width: 768px), (pointer: coarse)'

export function isMobileDevice() {
  return typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
}

/** Detecta viewport mobile ou ponteiro touch sem causar reflows no loop 3D */
export function useIsMobile() {
  const [mobile, setMobile] = useState(isMobileDevice)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = () => setMobile(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

/**
 * Posição do cursor/toque na janela, compartilhada pelas cenas 3D.
 * Os canvases têm pointer-events: none, então lemos direto do window.
 */
export const pointer = {
  x: 0,
  y: 0,
  /** performance.now() do último movimento */
  last: -Infinity,
}

let attached = false

export function attachPointer() {
  if (attached) return
  attached = true
  const set = (x: number, y: number) => {
    pointer.x = x
    pointer.y = y
    pointer.last = performance.now()
  }
  window.addEventListener('pointermove', (e) => set(e.clientX, e.clientY), { passive: true })
  window.addEventListener('touchmove', (e) => set(e.touches[0].clientX, e.touches[0].clientY), { passive: true })
}

/** Direção do olhar (-1..1) em relação a um ponto da tela */
export function lookFrom(cx: number, cy: number) {
  const w = window.innerWidth
  const h = window.innerHeight
  return {
    x: Math.max(-1, Math.min(1, (pointer.x - cx) / (w * 0.5))),
    y: Math.max(-1, Math.min(1, (pointer.y - cy) / (h * 0.5))),
  }
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
/** Interpolação exponencial independente de FPS */
export const damp = (current: number, target: number, lambda: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt))
