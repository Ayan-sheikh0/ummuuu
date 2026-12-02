import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { TulipIcon } from '../components/Tulips.jsx'
import { burst } from '../fx.js'
import { ARABIC_NAME, WISH } from '../data/content.js'

export default function Birthday() {
  useEffect(() => {
    const iv = setInterval(
      () => burst(Math.random() * window.innerWidth, window.innerHeight + 10, 6, { sp: 2, up: 5, g: -0.01, h: 342 }),
      540
    )
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="m-auto w-full max-w-[640px] text-center py-2 px-2 relative">
      {/* Ambient spotlight matching Page 1 */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] sm:w-[440px] h-[310px] sm:h-[440px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(240,118,155,0.24), rgba(244,198,148,0.12) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="glass-card relative rounded-3xl px-5 py-7 sm:px-9 sm:py-9"
      >
        <div className="glass inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-3 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-[#f4c694]">
          <TulipIcon className="w-3.5 h-3.5" color="#f0769b" accent="#f4c694" />
          <span>Salgirah Mubarak</span>
        </div>

        <h1 className="font-display font-bold leading-tight text-[clamp(1.95rem,7vw,3rem)] bg-gradient-to-r from-[#fff3f6] via-[#f9c9d8] to-[#f4c694] bg-clip-text text-transparent">
          Happy Birthday,{' '}
          <span dir="rtl" lang="ur" className="font-urdu inline-block px-1 text-[#f4c694]">
            {ARABIC_NAME}
          </span>
        </h1>

        <div className="font-script font-bold leading-none my-2.5 text-[clamp(2.4rem,10vw,3.9rem)] text-[#f4c694] drop-shadow-[0_4px_20px_rgba(240,118,155,0.35)]">
          5 December
        </div>

        <div className="w-16 h-[1px] mx-auto my-3.5 bg-gradient-to-r from-transparent via-[#f4c694]/60 to-transparent" />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="text-[1.15rem] sm:text-[1.3rem] leading-relaxed text-[#fff4f7]/90"
        >
          {WISH}
        </motion.p>
      </motion.div>
    </div>
  )
}
