'use client'

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react'
import { useState } from 'react'
import { projects } from '@/constants/data'
import SectionHeading from './section-heading'

function splitTitle(title: string) {
  const [name, ...rest] = title.split(/\s[-–]\s/)
  return { name, kind: rest.join(' ') }
}

const hasImage = (p: (typeof projects)[number]) =>
  !!p.image && !p.image.includes('placeholder')

export default function ProjectsSection() {
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-20"
      onPointerMove={(e) => {
        x.set(e.clientX)
        y.set(e.clientY)
      }}
    >
      <SectionHeading
        id="projects-title"
        title="Projects"
        count={projects.length}
      />

      <ul className="mt-10 md:mt-14" onPointerLeave={() => setActive(null)}>
        {projects.map((project, i) => {
          const { name, kind } = splitTitle(project.title)
          const dimmed = active !== null && active !== i
          const Tag = project.link ? 'a' : 'div'
          return (
            <li
              key={project.title}
              className="border-border border-t last:border-b"
            >
              <Tag
                {...(project.link
                  ? { href: project.link, target: '_blank', rel: 'noreferrer' }
                  : {})}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 px-5 py-5 transition-opacity duration-500 md:px-8 md:py-6"
                style={{ opacity: dimmed ? 0.3 : 1 }}
              >
                <span className="display col-span-12 text-[clamp(2.25rem,5.2vw,5.25rem)] font-extrabold transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-3 md:col-span-6">
                  {name}
                </span>
                <span className="text-muted-foreground col-span-12 text-base md:col-span-2">
                  {kind || 'Open source'}
                </span>
                <span className="text-muted-foreground col-span-12 text-sm md:col-span-4 md:text-right">
                  {project.skills.slice(0, 4).join(', ')}
                </span>
                {'description' in project && project.description && (
                  <span className="col-span-12 max-w-[60ch] text-[15px] md:col-span-6 md:col-start-7">
                    {project.description}
                  </span>
                )}
                {hasImage(project) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="col-span-12 mt-3 aspect-[16/10] w-full rounded-lg object-cover md:hidden"
                  />
                )}
              </Tag>
            </li>
          )
        })}
      </ul>

      {/* Cursor-following preview, desktop only */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {active !== null && hasImage(projects[active]) && (
            <motion.div
              key="frame"
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="bg-cobalt relative -mt-[9.5rem] ml-8 aspect-[16/10] w-[30vw] max-w-[480px] overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(30,46,240,0.45)]"
            >
              {projects.map((p, i) =>
                hasImage(p) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <motion.img
                    key={p.title}
                    src={p.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={false}
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.12,
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null,
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
