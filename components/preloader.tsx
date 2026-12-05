'use client'

import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import { useIntro } from './intro-context'

export default function Preloader() {
  const { finish } = useIntro()
  const [done, setDone] = useState(false)
  const progress = useMotionValue(0)
  const label = useTransform(progress, (v) =>
    String(Math.round(v)).padStart(3, '0'),
  )
  const barScale = useTransform(progress, (v) => v / 100)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDone(true)
      finish()
      return
    }
    document.documentElement.style.overflow = 'hidden'
    const controls = animate(progress, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        setDone(true)
        document.documentElement.style.overflow = ''
        // let the panel begin lifting before the name rises
        setTimeout(finish, 250)
      },
    })
    return () => {
      controls.stop()
      document.documentElement.style.overflow = ''
    }
  }, [finish, progress])

  return (
    <motion.div
      aria-hidden
      className="bg-ink text-paper fixed inset-0 z-[100] flex flex-col justify-between p-5 md:p-8"
      initial={{ y: 0 }}
      animate={done ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      style={{ pointerEvents: done ? 'none' : 'auto' }}
    >
      <div className="flex items-start justify-between text-sm">
        <span>Himanshu Suthar</span>
        <span className="text-paper/60">Portfolio, 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <motion.span className="display text-[28vw] leading-[0.75] tabular-nums md:text-[18vw]">
          {label}
        </motion.span>
        <span className="text-paper/60 mb-2 hidden max-w-[22ch] text-right text-sm md:block">
          Loading the work of a full stack and mobile developer
        </span>
      </div>
      <motion.div
        className="bg-lilac absolute inset-x-0 bottom-0 h-1 origin-left"
        style={{ scaleX: barScale }}
      />
    </motion.div>
  )
}
