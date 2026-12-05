'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import { useIntro } from './intro-context'

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

/** True while the header sits over a cobalt section. */
function useOverCobalt() {
  const [over, setOver] = useState(true)
  useEffect(() => {
    const check = () => {
      const probe = 28
      const hit = Array.from(
        document.querySelectorAll<HTMLElement>('[data-surface="cobalt"]'),
      ).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= probe && r.bottom >= probe && r.height > 0
      })
      setOver(hit)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])
  return over
}

export default function SiteHeader() {
  const { ready } = useIntro()
  const time = useLocalTime()
  const overCobalt = useOverCobalt()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 grid grid-cols-2 items-center px-5 py-4 text-sm transition-colors duration-300 md:grid-cols-3 md:px-8',
        overCobalt ? 'text-paper' : 'text-foreground',
      )}
    >
      <Link href="#top" className="font-medium tracking-tight">
        Himanshu Suthar
      </Link>

      <nav aria-label="Sections" className="hidden justify-center md:flex">
        <ul className="flex gap-6">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group relative inline-block overflow-hidden"
              >
                <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                  {item.label}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
                >
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-end gap-5">
        <span className="hidden tabular-nums opacity-70 sm:inline">
          Vadodara {time ?? '--:--'} IST
        </span>
        <Link href="#contact" className="md:hidden">
          Contact
        </Link>
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          aria-label={
            mounted && resolvedTheme === 'dark'
              ? 'Switch to light theme'
              : 'Switch to dark theme'
          }
          className="relative h-4 w-4 rounded-full border border-current"
        >
          <span
            className={cn(
              'absolute inset-0 rounded-full bg-current transition-[clip-path] duration-500',
              mounted && resolvedTheme === 'dark'
                ? '[clip-path:inset(0_0_0_50%)]'
                : '[clip-path:inset(0_50%_0_0)]',
            )}
          />
        </button>
      </div>
    </motion.header>
  )
}
