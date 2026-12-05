'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { experiences } from '@/constants/data'
import SectionHeading from './section-heading'

function formatRange(range: string) {
  // "JUN 2025 - PRESENT" -> "Jun 2025 to now"
  return range
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(' - Present', ' to now')
    .replace(' - ', ' to ')
}

export default function ExperienceSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
      <SectionHeading id="work-title" title="Work" count={experiences.length} />

      <ol className="mt-10 md:mt-14">
        {experiences.map((exp, i) => {
          const isOpen = open === i
          return (
            <li
              key={exp.company}
              className="border-border border-t last:border-b"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`exp-${i}`}
                className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-1 px-5 py-6 text-left md:px-8 md:py-8"
              >
                <span className="text-muted-foreground col-span-12 text-sm tabular-nums md:col-span-3">
                  {formatRange(exp.year)}
                </span>
                <span className="display group-hover:text-cobalt dark:group-hover:text-lilac col-span-10 text-[clamp(2.75rem,6.5vw,6.5rem)] font-extrabold transition-colors duration-300 md:col-span-6">
                  {exp.company}
                </span>
                <span className="col-span-2 flex justify-end md:order-last md:col-span-1">
                  <span
                    aria-hidden
                    className="relative block h-5 w-5 transition-transform duration-500 ease-[var(--ease-expo)]"
                    style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}
                  >
                    <span className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-current" />
                    <span className="absolute top-0 left-1/2 h-full w-[2px] -translate-x-1/2 bg-current" />
                  </span>
                </span>
                <span className="col-span-12 text-base md:col-span-2">
                  {exp.title}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`exp-${i}`}
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-12 gap-x-4 px-5 pb-10 md:px-8">
                      <div
                        className="[&_li]:before:bg-cobalt dark:[&_li]:before:bg-lilac col-span-12 max-w-[64ch] text-[15px] leading-relaxed md:col-span-6 md:col-start-4 [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:top-[0.6em] [&_li]:before:left-0 [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_ul]:space-y-3"
                        dangerouslySetInnerHTML={{ __html: exp.description }}
                      />
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-cobalt dark:hover:text-lilac col-span-12 mt-6 self-start text-sm underline decoration-1 underline-offset-4 md:col-span-2 md:mt-0 md:text-right"
                        >
                          Visit {exp.company}
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
