import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { COMPANY } from '../config/company'

const SESSION_KEY = 'hospicare_intro_played'

export function HeartbeatSplash() {
  const [phase, setPhase] = useState<'pump' | 'expand' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    if (sessionStorage.getItem(SESSION_KEY) === '1') return 'done'
    return 'pump'
  })

  useEffect(() => {
    if (phase === 'done') return

    // Lock scroll briefly while the intro animation plays
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const expandTimer = window.setTimeout(() => {
      setPhase('expand')
    }, 1550)

    const doneTimer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, '1')
      setPhase('done')
      document.body.style.overflow = prevOverflow
    }, 2350)

    return () => {
      window.clearTimeout(expandTimer)
      window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [phase === 'done'])

  const skipIntro = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setPhase('done')
  }

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          role="presentation"
          onClick={skipIntro}
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'expand' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: phase === 'expand' ? 0.65 : 0.3, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2542] via-[#123B67] to-[#087EBB] cursor-pointer overflow-hidden"
        >
          {/* Expanding concentric heartbeat pulse rings */}
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={
              phase === 'expand'
                ? { scale: 6, opacity: 0 }
                : { scale: [0.85, 1.85], opacity: [0.55, 0] }
            }
            transition={
              phase === 'expand'
                ? { duration: 0.75, ease: 'easeIn' }
                : { duration: 0.85, repeat: Infinity, ease: 'easeOut' }
            }
            className="absolute h-44 w-44 rounded-full border-2 border-[#16B6B0]/70"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={
              phase === 'expand'
                ? { scale: 8, opacity: 0 }
                : { scale: [0.85, 2.3], opacity: [0.35, 0] }
            }
            transition={
              phase === 'expand'
                ? { duration: 0.75, ease: 'easeIn' }
                : { duration: 0.85, delay: 0.25, repeat: Infinity, ease: 'easeOut' }
            }
            className="absolute h-44 w-44 rounded-full border border-[#62B96B]/60"
          />

          {/* Pumping & Zooming Heart Emblem */}
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={
              phase === 'expand'
                ? { scale: 14, opacity: 0 }
                : {
                    scale: [1, 1.18, 1.02, 1.24, 1],
                    opacity: 1,
                  }
            }
            transition={
              phase === 'expand'
                ? { duration: 0.75, ease: [0.65, 0, 0.35, 1] }
                : {
                    scale: {
                      duration: 1.35,
                      times: [0, 0.18, 0.36, 0.56, 1],
                      ease: 'easeInOut',
                    },
                    opacity: { duration: 0.35 },
                  }
            }
            className="relative z-10 flex flex-col items-center"
          >
            {/* Glowing Heart SVG matching Hospicare brand colors */}
            <div className="relative flex items-center justify-center h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-white shadow-[0_0_60px_rgba(22,182,176,0.55)] p-4">
              <svg
                viewBox="0 0 120 110"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="splashHeartGrad" x1="10" y1="15" x2="110" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#123B67" />
                    <stop offset="55%" stopColor="#087EBB" />
                    <stop offset="100%" stopColor="#16B6B0" />
                  </linearGradient>
                </defs>
                <path
                  d="M60 98 C56 95 12 66 12 36 C12 20 24 10 38 10 C48 10 55 15 60 24 C65 15 72 10 82 10 C96 10 108 20 108 36 C108 66 64 95 60 98 Z"
                  fill="url(#splashHeartGrad)"
                />
                {/* Crisp white heartbeat pulse line */}
                <path
                  d="M22 50 H40 L48 34 L57 68 L67 28 L75 56 L82 50 H98"
                  stroke="#FFFFFF"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* Brand Wordmark fading neatly away on expand */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{
              opacity: phase === 'expand' ? 0 : 1,
              y: phase === 'expand' ? -10 : 0,
            }}
            transition={{ duration: 0.4, delay: phase === 'expand' ? 0 : 0.25 }}
            className="relative z-10 mt-7 text-center text-white"
          >
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold tracking-tight">
              {COMPANY.name}
            </p>
            <p className="mt-1.5 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#5eead4]">
              {COMPANY.tagline}
            </p>
          </motion.div>

          <span className="sr-only">Opening Hospicare Health Solutions website</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
