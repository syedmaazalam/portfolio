import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function PageIntro() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!show) return

    const timer = setTimeout(() => {
      setShow(false)
    }, 1100)

    return () => clearTimeout(timer)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="page-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -20,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3B] text-[#F0F7FF] pointer-events-none"
        >
          <div className="flex flex-col items-center gap-4">
            {/* Pulsing logo icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.08, 1], opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.6)]"
            >
              <span className="font-mono font-bold text-2xl tracking-tighter text-white">
                SMA
              </span>
            </motion.div>

            {/* Title reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-xl font-semibold tracking-wide text-white">Syed Maaz Alam</h2>
              <p className="text-xs tracking-widest text-[#60A5FA] uppercase font-mono mt-1">
                Software Engineer • Portfolio
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
