'use client'

import type React from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useIntro } from './intro-context'

const ease = [0.16, 1, 0.3, 1] as const

function RisingWord({
  word,
  delay,
  ready,
  className,
  style,
  innerRef,
}: {
  word: string
  delay: number
  ready: boolean
  className?: string
  style?: React.CSSProperties
  innerRef?: React.Ref<HTMLSpanElement>
}) {
  return (
    <span className={className} style={style} aria-hidden>
      <span ref={innerRef} className="inline-block whitespace-nowrap">
        {word.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden pb-[0.04em] align-bottom"
          >
            <motion.span
              className="inline-block"
              initial={{ y: '105%' }}
              animate={ready ? { y: '0%' } : undefined}
              transition={{ duration: 1.1, ease, delay: delay + i * 0.045 }}
            >
              {char}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  )
}

/** Font size (px) that makes `ref` exactly fill its parent's width. */
function useFitText<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState<number | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el?.parentElement) return
    const fit = () => {
      const parent = el.parentElement!
      const available = parent.clientWidth
      // tracking must scale with the probe size, so set it in em here
      el.style.fontSize = '100px'
      el.style.letterSpacing = '-0.02em'
      const natural = el.scrollWidth
      el.style.fontSize = ''
      el.style.letterSpacing = ''
      if (natural > 0) setSize(Math.floor((available / natural) * 100 * 0.995))
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)
    return () => ro.disconnect()
  }, [])
  return { ref, size }
}

export default function Hero() {
  const fit = useFitText<HTMLSpanElement>()
  const { ready } = useIntro()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86])
  const radius = useTransform(scrollYProgress, [0, 0.6], [0, 40])
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[560px]">
      <motion.div
        data-surface="cobalt"
        style={{ scale, borderRadius: radius }}
        className="bg-cobalt text-paper relative flex h-full origin-top flex-col justify-end overflow-hidden px-5 pb-5 md:px-8 md:pb-6"
      >
        <h1 className="sr-only">
          Himanshu Suthar, full stack and mobile developer
        </h1>

        <motion.div
          style={{ opacity: fade }}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mb-[4vh] grid grid-cols-1 gap-4 text-[15px] leading-snug sm:grid-cols-2 md:grid-cols-12 md:text-base"
        >
          <p className="max-w-[30ch] md:col-span-4">
            Full stack and mobile developer. I build web and mobile products end
            to end, from the database to the Play Store release.
          </p>
          <p className="text-paper/70 max-w-[30ch] md:col-span-4 md:col-start-6">
            Currently a software engineer at FAE Bikes, working on their CRM,
            internal tools and rider app.
          </p>
          <p className="text-paper/70 hidden items-end justify-end md:col-span-3 md:col-start-10 md:flex">
            Scroll to see the work
          </p>
        </motion.div>

        <motion.div style={{ y: nameY }} className="display select-none">
          <RisingWord
            word="Himanshu"
            delay={0}
            ready={ready}
            innerRef={fit.ref}
            style={fit.size ? { fontSize: fit.size } : undefined}
            className="block text-[22vw] leading-[0.8] font-black tracking-[-0.02em]"
          />
          <RisingWord
            word="Suthar"
            delay={0.18}
            ready={ready}
            style={fit.size ? { fontSize: fit.size } : undefined}
            className="text-lilac block text-right text-[22vw] leading-[0.8] font-black tracking-[-0.02em]"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
