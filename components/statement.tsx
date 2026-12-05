'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { summary } from '@/constants/data'

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  )
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  })
  const words = summary.split(' ')

  return (
    <section
      aria-label="About"
      className="grid grid-cols-1 px-5 py-[22vh] md:grid-cols-12 md:px-8"
    >
      <p
        ref={ref}
        className="text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.03em] md:col-span-10 md:col-start-3"
      >
        <span className="sr-only">{summary}</span>
        <span aria-hidden>
          {words.map((w, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {w}
            </Word>
          ))}
        </span>
      </p>
    </section>
  )
}
