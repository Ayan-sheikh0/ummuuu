import { motion } from 'framer-motion'
import { TulipIcon } from '../components/Tulips.jsx'
import { SPECIAL } from '../data/content.js'

export default function Special() {
  return (
    <div className="m-auto w-full max-w-[650px] text-center py-2 px-2 relative">
      {/* Ambient spotlight matching Page 1 */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] sm:w-[440px] h-[310px] sm:h-[440px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(240,118,155,0.22), rgba(244,198,148,0.12) 52%, transparent 74%)',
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
          <span>Dil Ki Baat</span>
        </div>

        <h2 className="font-display italic font-bold leading-tight text-[clamp(1.75rem,6vw,2.6rem)] mb-4 bg-gradient-to-r from-[#fff3f6] via-[#f9c9d8] to-[#f4c694] bg-clip-text text-transparent">
          Tum Mere Liye Kitni Khaas Ho…
        </h2>

        <div className="space-y-4 text-left sm:text-center">
          {SPECIAL.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 + i * 0.55 }}
              className="text-[1.12rem] sm:text-[1.26rem] leading-relaxed text-[#fff4f7]/90 px-3 py-2.5 rounded-2xl bg-white/[0.03] border border-[#f4c694]/10"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
