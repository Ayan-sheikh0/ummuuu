// Tiny particle store used by the fireworks canvas. Call burst() from anywhere.
const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches
// Hard cap so repeated fireworks can't bloat the canvas and tank phones.
const MAX_PARTICLES = isMobile ? 480 : 1400
export const particles = []
export function burst(x, y, n, o = {}) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const s = (o.sp || 5) * (0.25 + Math.random())
    particles.push({
      x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (o.up || 0),
      g: o.g ?? 0.06, l: 1, d: 0.007 + Math.random() * 0.012,
      h: o.h ?? 300 + Math.random() * 60, r: 1 + Math.random() * 2.2,
    })
  }
  if (particles.length > MAX_PARTICLES) {
    particles.splice(0, particles.length - MAX_PARTICLES)
  }
}
