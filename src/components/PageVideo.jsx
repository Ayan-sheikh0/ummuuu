import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const base = import.meta.env.BASE_URL

// Ambient full-screen background video shown only on the 2nd (/birthday) and 3rd (/special) pages.
export default function PageVideo() {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 w-screen h-[100dvh] pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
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

