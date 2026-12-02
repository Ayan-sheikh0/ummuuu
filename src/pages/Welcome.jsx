import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { TulipIcon } from '../components/Tulips.jsx'
import { burst } from '../fx.js'
import { playMusic } from '../audio.js'
import { ARABIC_NAME, NAME } from '../data/content.js'

export default function Welcome() {
  const nav = useNavigate()
  const [opening, setOpening] = useState(false)

  const onOpen = (e) => {
    if (opening) return
    setOpening(true)
    playMusic()

    const r = e.currentTarget.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    burst(cx, cy, 180, { sp: 7.5, g: 0.025, h: 342 })
    burst(cx, cy, 120, { sp: 5.5, g: 0.015, h: 32 })
    setTimeout(() => burst(window.innerWidth / 2, window.innerHeight * 0.42, 160, { sp: 8.5, g: 0.02, h: 345 }), 220)
    setTimeout(() => nav('/birthday'), 1350)
  }

  return (
    <div className="m-auto w-full max-w-[600px] text-center px-3 py-2 relative">
      {/* Soft luminous spotlight behind centerpiece */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] rounded-full blur-3xl transition-all duration-1000"
        style={{
          background: opening
            ? 'radial-gradient(circle, rgba(240,118,155,0.42), rgba(244,198,148,0.22) 48%, transparent 72%)'
            : 'radial-gradient(circle, rgba(240,118,155,0.22), rgba(244,198,148,0.1) 50%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Whisper header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="glass inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-2 font-sans text-[0.68rem] sm:text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#f4c694]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#f0769b] animate-pulse" />
        <span>05 December · Sirf Tumhare Liye</span>
      </motion.div>

      {/* Pretty Arabic/Urdu + English Name Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="flex flex-col items-center"
      >
        <h1
          dir="rtl"
          lang="ur"
          className="font-urdu font-bold text-[clamp(2.9rem,12vw,4.3rem)] leading-[1.9] py-1 text-[#f4c694] drop-shadow-[0_6px_26px_rgba(240,118,155,0.45)]"
        >
          {ARABIC_NAME}
        </h1>
        <span className="-mt-2 font-display italic tracking-[0.24em] uppercase text-sm sm:text-base text-[#f9c9d8]/90">
          {NAME}
        </span>
      </motion.div>

      {/* Goosebumps lines */}
      <div className="mt-3 space-y-1.5 max-w-[30rem] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.85 }}
          className="text-[1.12rem] sm:text-[1.28rem] text-[#fff4f7]/80 italic"
        >
          Aage badhne se pehle bas ek pal ruk kar mehsoos karna…
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.45 }}
          className="text-[1.2rem] sm:text-[1.42rem] font-semibold text-[#fdf2f5] leading-snug"
        >
          Poori duniya me mere dil ko sabse zyada sukoon sirf <span className="text-[#f4c694]">tumse</span> mila hai.
        </motion.p>
      </div>

      {/* Interactive Luminous Tulip-Heart Seal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.85 }}
        className="my-5 sm:my-6 flex justify-center"
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label="Tap to open your birthday surprise"
          className={`group relative w-36 h-36 sm:w-40 sm:h-40 rounded-full grid place-items-center cursor-pointer border-0 bg-transparent p-0 transition-transform duration-700 ${
            opening ? 'scale-110' : 'hover:scale-105 active:scale-95'
          }`}
        >
          <span className="pulse-ring absolute inset-1 rounded-full border border-[#f0769b]/45" aria-hidden="true" />

          <svg viewBox="0 0 160 160" className="spin-slow absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="url(#sealGrad)"
              strokeWidth="1.2"
              strokeDasharray="3 7"
              opacity="0.75"
            />
            <circle cx="80" cy="6" r="2.3" fill="#f4c694" />
            <circle cx="80" cy="154" r="2.3" fill="#f0769b" />
            <defs>
              <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f0769b" />
                <stop offset="100%" stopColor="#f4c694" />
              </linearGradient>
            </defs>
          </svg>

          <span
            className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full grid place-items-center border transition-all duration-700 ${
              opening
                ? 'bg-gradient-to-br from-[#f0769b] to-[#f4c694] border-white/70 shadow-[0_0_55px_rgba(240,118,155,0.85)]'
                : 'glass-card border-[#f4c694]/40 shadow-[0_0_38px_rgba(240,118,155,0.34)] group-hover:shadow-[0_0_50px_rgba(244,198,148,0.48)]'
            }`}
          >
            <div className="flex flex-col items-center">
              <TulipIcon
                className={`w-8 h-9 sm:w-9 sm:h-10 transition-transform duration-500 ${opening ? 'scale-110' : 'group-hover:scale-105'}`}
                color={opening ? '#fffaf7' : '#f0769b'}
                accent={opening ? '#ffe4ec' : '#f4c694'}
              />
              <span className={`font-sans text-[0.62rem] uppercase tracking-[0.2em] mt-1 ${opening ? 'text-white' : 'text-[#f4c694]'}`}>
                {opening ? 'Opening' : 'Tap Here'}
              </span>
            </div>
          </span>
        </button>
      </motion.div>

      {/* Bottom CTA / Opening whisper */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 2.15 }}
      >
        {!opening ? (
          <>
            <button type="button" onClick={onOpen} className="btn btn-shimmer">
              Kholo Apna Surprise
            </button>
            <p className="hint mt-2.5 text-[#fff4f7]/65">
              Har lafz dil se likha hai — sound on rakhna
            </p>
          </>
        ) : (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-display italic text-xl sm:text-2xl text-[#f4c694]"
          >
            Salgirah Mubarak, meri sabse khaas dua…
          </motion.p>
        )}
      </motion.div>
    </div>
  )
}
