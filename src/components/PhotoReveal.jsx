import { useEffect, useRef, useState } from 'react'
import { TulipIcon } from './Tulips.jsx'

// Full-screen particle reveal: mode 1 = scatter & gather across the full viewport, mode 2 = cosmic vortex.
// Background typography glows behind the particles, while a soft glass caption sits cleanly at the bottom.
export default function PhotoReveal({ src, mode, caption, watermark, alt }) {
  const wrap = useRef(null)
  const cv = useRef(null)
  const img = useRef(null)
  const bgImg = useRef(null)
  const replay = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const container = wrap.current
    const canvas = cv.current
    const image = img.current
    const backdrop = bgImg.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const isMobile = window.matchMedia('(max-width: 640px)').matches
    const D = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    let raf = 0
    let P = []
    let t0 = 0
    let stopAt = 0
    let cw = 0
    let ch = 0
    let doneFlag = false
    const o = new Image()

    const getRenderBox = (viewW, viewH, imgW, imgH) => {
      const imgAspect = imgW / imgH
      const viewAspect = viewW / viewH
      const useCover = viewAspect < 0.85
      let rw, rh
      if (useCover) {
        if (viewAspect > imgAspect) {
          rw = viewW
          rh = viewW / imgAspect
        } else {
          rh = viewH
          rw = viewH * imgAspect
        }
      } else {
        if (viewAspect > imgAspect) {
          rh = viewH
          rw = viewH * imgAspect
        } else {
          rw = viewW
          rh = viewW / imgAspect
        }
      }
      return { rx: (viewW - rw) / 2, ry: (viewH - rh) / 2, rw, rh }
    }

    const init = () => {
      if (!o.naturalWidth || !o.naturalHeight) return false
      cw = container.clientWidth || window.innerWidth
      ch = container.clientHeight || window.innerHeight
      canvas.width = cw * D
      canvas.height = ch * D
      ctx.setTransform(D, 0, 0, D, 0, 0)

      const gw = isMobile ? 18 : cw < 520 ? 24 : 32
      const gh = Math.max(16, Math.round((gw * o.height) / o.width))
      const oc = document.createElement('canvas')
      oc.width = gw
      oc.height = gh
      const ox = oc.getContext('2d')
      ox.drawImage(o, 0, 0, gw, gh)
      const d = ox.getImageData(0, 0, gw, gh).data
      const { rx, ry, rw, rh } = getRenderBox(cw, ch, o.width, o.height)

      P = []
      for (let j = 0; j < gh; j++) {
        for (let i = 0; i < gw; i++) {
          const k = (j * gw + i) * 4
          const tx = rx + ((i + 0.5) * rw) / gw
          const ty = ry + ((j + 0.5) * rh) / gh
          const dist = Math.hypot(tx - cw / 2, ty - ch / 2)
          P.push({
            tx,
            ty,
            dist,
            a: Math.atan2(ty - ch / 2, tx - cw / 2),
            c: `${(d[k] + 255) >> 1},${(d[k + 1] + 150) >> 1},${(d[k + 2] + 175) >> 1}`,
            sx: Math.random() * cw,
            sy: Math.random() * ch,
            dl: mode === 1 ? Math.random() * 1900 : dist * 2.4,
            o: Math.random() * 6.283,
            orb: (i + j) % 6 === 0,
          })
        }
      }

      t0 = performance.now()
      doneFlag = false
      setRevealed(false)
      image.style.opacity = mode === 1 ? 0 : 1
      image.style.clipPath = mode === 2 ? 'circle(0% at 50% 50%)' : 'none'
      if (backdrop) backdrop.style.opacity = 0
      return true
    }

    const draw = (now) => {
      const t = now - t0
      // Once the reveal has settled, stop the loop instead of burning frames forever.
      // Check before clearing so the final frame stays on screen.
      if (stopAt && t > stopAt) {
        raf = 0
        return
      }

      ctx.clearRect(0, 0, cw, ch)
      ctx.globalCompositeOperation = 'lighter'

      const rv = t > 3400 ? Math.min((t - 3400) / 1700, 1) : 0
      if (rv > 0.7 && !doneFlag) {
        doneFlag = true
        stopAt = t + 1600
        setRevealed(true)
      }

      const maxDim = Math.max(cw, ch)
      const q = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.28)

      for (const p of P) {
        let e = Math.min(Math.max((t - p.dl) / (mode === 1 ? 2200 : 2400), 0), 1)
        e = 1 - Math.pow(1 - e, 3)

        let px, py
        if (mode === 1) {
          px = p.sx + (p.tx - p.sx) * e + Math.sin(t / 420 + p.o) * (1 - e) * 18
          py = p.sy + (p.ty - p.sy) * e + Math.cos(t / 520 + p.o) * (1 - e) * 10
        } else {
          const r = (1 - e) * maxDim * 0.52
          const an = p.a + (1 - e) * 6.5
          px = cw / 2 + Math.cos(an) * (p.dist + r)
          py = ch / 2 + Math.sin(an) * (p.dist + r)
        }

        let al = 0.92 * (1 - rv)
        if (rv > 0 && p.orb) {
          const an = p.o + t / 3200
          px += (cw / 2 + q(Math.cos(an)) * (cw * 0.45) - px) * rv
          py += (ch / 2 + q(Math.sin(an)) * (ch * 0.44) - py) * rv
          al = 0.7
        }

        if (al <= 0.01) continue
        ctx.fillStyle = `rgba(${p.c},${al})`
        ctx.beginPath()
        ctx.arc(px, py, isMobile ? 2.6 : 2.3, 0, 6.283)
        ctx.fill()

        // The soft halo doubles the per-particle draw calls; skip it on phones.
        if (!isMobile) {
          ctx.fillStyle = `rgba(255,214,222,${al * 0.2})`
          ctx.beginPath()
          ctx.arc(px, py, 6, 0, 6.283)
          ctx.fill()
        }
      }

      if (mode === 1) {
        image.style.opacity = rv
      } else {
        image.style.clipPath = `circle(${rv * 85}% at 50% 50%)`
      }
      if (backdrop) backdrop.style.opacity = rv * 0.44

      raf = requestAnimationFrame(draw)
    }

    let cancelled = false
    const start = () => {
      if (cancelled) return
      cancelAnimationFrame(raf)
      stopAt = 0
      if (init()) raf = requestAnimationFrame(draw)
    }

    o.onload = start
    o.src = src
    if (o.complete && o.naturalWidth) start()
    replay.current = () => {
      if (P.length) start()
    }

    const onResize = () => {
      if (o.complete && o.naturalWidth) start()
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelled = true
      o.onload = null
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [src, mode])

  return (
    <div
      ref={wrap}
      onClick={() => replay.current?.()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          replay.current?.()
        }
      }}
      aria-label={`${alt}. Tap anywhere to replay particle reveal.`}
      className="fixed inset-0 w-screen h-[100dvh] z-[5] overflow-hidden cursor-pointer select-none bg-[#110617]"
    >
      {/* Background Urdu calligraphy + poetic caption behind particles & photo */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <span dir="rtl" lang="ur" className="font-urdu text-[clamp(3rem,13vw,6.8rem)] leading-[1.9] text-[#f4c694]/25">
          {watermark}
        </span>
        <p className="mt-2 max-w-[28ch] font-display italic text-[clamp(1.1rem,3.4vw,1.7rem)] text-[#fff4f7]/35">
          {caption}
        </p>
      </div>

      {/* Blurred ambient full-screen fill for wide viewports */}
      <img
        ref={bgImg}
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-[1] w-full h-full object-cover scale-110 blur-2xl pointer-events-none transition-opacity duration-300"
        style={{ opacity: 0 }}
      />

      {/* Full-screen photo */}
      <img
        ref={img}
        src={src}
        alt={alt}
        className="absolute inset-0 z-[2] w-full h-full object-cover object-center sm:object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.5)] pointer-events-none"
      />

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 55%, rgba(17, 6, 23, 0.38) 100%)',
        }}
      />

      {/* Full-screen particle canvas */}
      <canvas ref={cv} className="absolute inset-0 z-[4] w-full h-full pointer-events-none" />

      {/* Subtle floating glass caption at bottom */}
      <div
        className={`absolute inset-x-0 bottom-[74px] sm:bottom-[72px] z-[6] flex flex-col items-center px-3.5 sm:px-4 pointer-events-none transition-all duration-1000 ${
          revealed ? 'opacity-95 translate-y-0' : 'opacity-70 translate-y-1'
        }`}
      >
        <div className="max-w-[540px] rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 text-center bg-[rgba(17,6,23,0.55)] backdrop-blur-md border border-[#f4c694]/25 shadow-lg text-[#fff4f7]">
          <p className="font-display italic text-[1rem] sm:text-[1.18rem] leading-snug drop-shadow">
            <TulipIcon className="w-4 h-4 mr-1.5 -mt-1 inline-block" color="#f0769b" accent="#f4c694" />
            {caption}
          </p>
          <p className="font-sans text-[0.66rem] sm:text-[0.7rem] uppercase tracking-[0.15em] text-[#f4c694]/80 mt-1">
            Kahin bhi tap karo — particles phir se judenge
          </p>
        </div>
      </div>
    </div>
  )
}
