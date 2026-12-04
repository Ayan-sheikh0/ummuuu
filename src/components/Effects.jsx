import { useEffect, useRef } from 'react'
import { particles } from '../fx.js'
import Butterflies from './Butterflies.jsx'
import TulipGarden from './Tulips.jsx'

// Floating rose/champagne sparkles (back), fluttering butterflies & tulips, and fireworks (front).
export default function Effects({ subtleGarden = false }) {
  const bg = useRef(null)
  const fg = useRef(null)

  useEffect(() => {
    const bgCanvas = bg.current
    const fgCanvas = fg.current
    if (!bgCanvas || !fgCanvas) return

    const bx = bgCanvas.getContext('2d')
    const fc = fgCanvas.getContext('2d')
    if (!bx || !fc) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.matchMedia('(max-width: 640px)').matches
    // Smaller backing buffers + fewer, slower particles keep phones at a steady frame rate.
    const D = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    let W = 0
    let H = 0
    let raf = 0
    const frameInterval = isMobile ? 1000 / 30 : 0
    let lastDraw = 0

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      for (const c of [bgCanvas, fgCanvas]) {
        c.width = W * D
        c.height = H * D
      }
    }
    resize()

    const glyphs = ['♥', '✦', '✿']
    const floaterCount = reduce ? 0 : isMobile ? 10 : 24
    const floaters = Array.from({ length: floaterCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 8 + Math.random() * 11,
      v: 0.2 + Math.random() * 0.4,
      p: Math.random() * 6,
      k: glyphs[Math.floor(Math.random() * glyphs.length)],
    }))

    const loop = (t) => {
      if (frameInterval && t - lastDraw < frameInterval) {
        raf = requestAnimationFrame(loop)
        return
      }
      lastDraw = t
      const night = document.body.classList.contains('night')

      bx.setTransform(D, 0, 0, D, 0, 0)
      bx.clearRect(0, 0, W, H)
      for (const f of floaters) {
        f.y -= f.v
        f.x += Math.sin(t / 1700 + f.p) * 0.3
        if (f.y < -20) {
          f.y = H + 20
          f.x = Math.random() * W
        }
        bx.globalAlpha = night ? 0.34 : 0.24
        bx.fillStyle = f.k === '✦'
          ? (night ? '#f4c694' : '#d49a7a')
          : (night ? '#f0769b' : '#d94e78')
        bx.font = f.s + 'px serif'
        bx.fillText(f.k, f.x, f.y)
      }

      fc.setTransform(D, 0, 0, D, 0, 0)
      fc.clearRect(0, 0, W, H)
      fc.globalCompositeOperation = 'lighter'
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += p.g
        p.vx *= 0.985
        p.l -= p.d
        if (p.l <= 0) {
          particles.splice(i, 1)
          continue
        }
        fc.fillStyle = `hsla(${p.h},90%,74%,${p.l})`
        fc.beginPath()
        fc.arc(p.x, p.y, p.r * (0.5 + p.l), 0, Math.PI * 2)
        fc.fill()
      }

      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(loop)
    }

    // Pause the animation while the tab is hidden to save battery and keep it smooth.
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    start()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <>
      <canvas ref={bg} className="fixed inset-0 w-full h-full pointer-events-none z-0" />
      <Butterflies />
      <TulipGarden subtle={subtleGarden} />
      <canvas ref={fg} className="fixed inset-0 w-full h-full pointer-events-none z-20" />
    </>
  )
}
