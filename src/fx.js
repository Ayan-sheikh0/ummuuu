// Tiny particle store used by the fireworks canvas. Call burst() from anywhere.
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
}
