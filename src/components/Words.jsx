import { motion } from 'framer-motion'

// Animates text in word by word.
export default function Words({ text, delay = 0, step = 0.1 }) {
  return text.split(' ').map((w, i) => (
    <motion.span key={i} className="inline-block mr-[.28em]"
      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay: delay + i * step, duration: 0.8 }}>
      {w}
    </motion.span>
  ))
}
