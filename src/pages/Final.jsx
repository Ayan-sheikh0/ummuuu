import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Cake from '../components/Cake.jsx'
import { TulipIcon } from '../components/Tulips.jsx'
import { burst } from '../fx.js'
import { FINAL_WISHES } from '../data/content.js'

const XS = [142, 161, 180, 199, 218]
const TOTAL_SEC = 5

export default function Final() {
  const nav = useNavigate()
  const [countdown, setCountdown] = useState(TOTAL_SEC)
  const [out, setOut] = useState(false)
  const [msg, setMsg] = useState(false)
  const [smoke, setSmoke] = useState([])
  const cake = useRef(null)
  const live = useRef({ out: false, fw: 0, tm: 0, navTm: 0 })

  const blow = useCallback(() => {
    const L = live.current
    if (L.out) return
    L.out = true
    setCountdown(0)
    setOut(true)
    setSmoke(
      XS.flatMap((x, i) =>
        [0, 1].map((k) => ({
          id: `${i}-${k}-${Date.now()}`,
          x,
          dx: (k === 0 ? -1 : 1) * 10 + (i - 2) * 5,
          delay: 0.16 * k + i * 0.08,
        }))
      )
    )

    const r = cake.current?.getBoundingClientRect()
    if (r) {
      burst(window.innerWidth / 2, r.top + r.height * 0.22, 340, { sp: 9.5, g: 0.035, h: 345 })
      burst(window.innerWidth / 2, r.top + r.height * 0.22, 180, { sp: 7, g: 0.025, h: 32 })
    }

    const shoot = () =>
      burst(
        60 + Math.random() * (window.innerWidth - 120),
        50 + Math.random() * window.innerHeight * 0.45,
        115,
        { sp: 6.5, g: 0.06, h: Math.random() < 0.5 ? 342 : 34 }
      )

    shoot()
    setTimeout(shoot, 320)
    setTimeout(shoot, 720)
    L.fw = setInterval(shoot, 850)
    L.tm = setTimeout(() => setMsg(true), 1400)
    L.navTm = setTimeout(() => nav('/welcome'), 5200)
  }, [nav])

  // 5-second countdown that automatically blows out the candles and then returns to the first page.
  useEffect(() => {
    if (out) return
    setCountdown(TOTAL_SEC)
    let current = TOTAL_SEC
    const iv = setInterval(() => {
      current -= 1
      if (current > 0) {
        setCountdown(current)
      } else {
        clearInterval(iv)
        setCountdown(0)
        blow()
      }
    }, 1000)
    return () => clearInterval(iv)
  }, [out, blow])

  useEffect(() => {
    const L = live.current
    return () => {
      clearInterval(L.fw)
      clearTimeout(L.tm)
      clearTimeout(L.navTm)
    }
  }, [])

  const progress = (countdown / TOTAL_SEC) * 100

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] z-[5] flex flex-col items-center justify-between pt-16 pb-20 px-4 overflow-hidden">
      {/* Ambient spotlight behind full-screen cake */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[540px] h-[360px] sm:h-[540px] rounded-full blur-3xl transition-opacity duration-1000"
        style={{
          background: out
            ? 'radial-gradient(circle, rgba(240,118,155,0.22), rgba(244,198,148,0.12) 52%, transparent 74%)'
            : 'radial-gradient(circle, rgba(255,210,142,0.28), rgba(240,118,155,0.14) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Top countdown / blown pill */}
      <div className="relative z-10 flex flex-col items-center text-center mt-1">
        {!out ? (
          <div className="glass-card inline-flex items-center gap-3.5 px-5 py-2 rounded-full">
            <div className="relative w-10 h-10 grid place-items-center">
              <svg viewBox="0 0 44 44" className="w-10 h-10 -rotate-90">
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(244,198,148,0.22)" strokeWidth="3.2" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#f0769b"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray={113.1}
                  strokeDashoffset={113.1 * (1 - progress / 100)}
                  style={{ transition: 'stroke-dashoffset 0.9s linear' }}
                />
              </svg>
              <AnimatePresence mode="wait">
                <motion.span
                  key={countdown}
                  initial={{ scale: 1.45, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute font-sans font-bold text-base text-[#f4c694]"
                >
                  {countdown}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-left">
              <p className="font-sans font-semibold text-sm sm:text-base leading-tight">
                Blow candle in <span className="text-[#f4c694]">{countdown}</span> sec
              </p>
              <p className="font-sans text-[0.72rem] opacity-75">Aankhein band karke dua maango…</p>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card inline-flex items-center gap-2 px-5 py-2 rounded-full font-sans font-semibold text-sm sm:text-base text-[#f4c694]"
          >
            <TulipIcon className="w-5 h-5" color="#f0769b" accent="#fbd5df" />
            <span>Candle is blown! Ameen ✨</span>
          </motion.div>
        )}
      </div>

      {/* Full-screen centered cake showcase */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center min-h-0 py-2">
        <div ref={cake} className={`cake relative w-[min(92vw,440px)] sm:w-[min(80vw,500px)] ${out ? 'out' : ''}`}>
          <div className="aura" />
          <Cake smoke={smoke} />
        </div>
      </div>

      {/* Subtle caption at bottom */}
      <p className="relative z-10 hint text-center">
        {out ? 'Wapas shuru par le chalte hain…' : 'Sirf ek khwahish aur tumhari muskaan'}
      </p>

      {/* Brief celebratory wish overlay before navigating automatically to page 1 */}
      {msg && (
        <div className="fixed inset-0 z-[35] grid place-items-center p-4 bg-[rgba(11,5,18,.68)] backdrop-blur-sm animate-[wi_0.7s_forwards]">
          <div className="glass-card max-w-[500px] px-6 py-7 rounded-3xl text-center !bg-[rgba(26,13,34,.9)] !text-[#fdf2f5] border border-[#f4c694]/30">
            <div className="flex justify-center gap-1.5 mb-2">
              <TulipIcon className="w-6 h-6" color="#f0769b" accent="#fbd5df" />
              <TulipIcon className="w-6 h-6" color="#f4c694" accent="#fff1e2" />
              <TulipIcon className="w-6 h-6" color="#f0769b" accent="#fbd5df" />
            </div>
            {FINAL_WISHES.map((t, i) => (
              <p
                key={i}
                className={`my-2.5 leading-relaxed ${
                  i === 0 ? 'text-2xl sm:text-3xl font-bold text-[#f4c694]' : i === FINAL_WISHES.length - 1 ? 'text-lg sm:text-xl font-bold text-[#f0769b]' : 'text-base sm:text-lg'
                }`}
              >
                {t}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
