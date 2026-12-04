import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const base = import.meta.env.BASE_URL
const MOBILE_QUERY = '(max-width: 640px)'

// Ambient full-screen background video shown only on the 2nd (/birthday) and 3rd (/special) pages.
// On phones the 8MB video is replaced with a lightweight static gradient so scrolling stays smooth.
export default function PageVideo() {
  const ref = useRef(null)
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = () => setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (isMobile) return
    const v = ref.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [isMobile])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 w-screen h-[100dvh] pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {isMobile ? (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 30% 22%, rgba(240,118,155,0.32), transparent 55%), radial-gradient(circle at 74% 78%, rgba(244,198,148,0.22), transparent 52%), linear-gradient(155deg, #1a0a20 0%, #2a1033 55%, #3b1335 100%)',
          }}
        />
      ) : (
        <video
          ref={ref}
          src={`${base}assets/bg-video.mp4`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-[1.02]"
        />
      )}
      {/* Soft velvet rose tint & vignette so foreground cards and text stay crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(28,10,32,0.42) 0%, rgba(17,6,23,0.72) 100%)',
        }}
      />
    </motion.div>
  )
}
