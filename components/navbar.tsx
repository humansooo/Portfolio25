'use client'

import type React from 'react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import { user } from '@/constants/data'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Now', href: '#building' },
  { name: 'Work', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
  { name: 'GitHub', href: user.github, external: true },
]

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const lastScrollY = useRef(0)
  const lenis = useLenis()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(
        currentScrollY <= lastScrollY.current || currentScrollY <= 80,
      )
      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!isMobileOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lenis?.stop()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      lenis?.start()
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileOpen, lenis])

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    const targetElement = document.getElementById(href.substring(1))
    if (!targetElement) return
    if (lenis) lenis.scrollTo(targetElement, { duration: 1.4 })
    else targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', href)
  }

  const linkProps = (item: (typeof navItems)[number]) =>
    item.external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : ({} as Record<string, never>)

  return (
    <>
      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        inert={!isMobileOpen}
        className={cn(
          'bg-background/80 fixed inset-0 z-40 backdrop-blur-lg transition-all duration-500 md:hidden',
          isMobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      >
        <nav
          aria-label="Mobile"
          className="flex h-full flex-col items-start justify-center gap-6 px-10"
        >
          {navItems.map((item, i) => (
            <Link
              key={item.name}
              href={item.href}
              {...linkProps(item)}
              onClick={(e) => {
                handleSmoothScroll(e, item.href)
                setIsMobileOpen(false)
              }}
              className={cn(
                'display text-foreground text-4xl transition-all duration-500',
                isMobileOpen
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-4 opacity-0',
              )}
              style={{ transitionDelay: isMobileOpen ? `${i * 60}ms` : '0ms' }}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      <header
        className={cn(
          'fixed top-0 z-50 w-full transition-transform duration-500',
          isVisible || isMobileOpen ? 'translate-y-0' : '-translate-y-full',
        )}
      >
        <div className="from-background via-background/70 pointer-events-none absolute inset-0 bg-gradient-to-b to-transparent" />
        <div className="relative mx-auto flex h-20 w-full max-w-[672px] items-center justify-between px-6 md:px-8">
          <Link
            href="/"
            aria-label={`${user.name} — home`}
            className="display text-foreground text-xl"
          >
            HS<em>.</em>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                {...linkProps(item)}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="font-geist-mono text-muted-foreground hover:text-foreground text-[11px] tracking-widest uppercase transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setIsMobileOpen((v) => !v)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            className="font-geist-mono text-muted-foreground hover:text-foreground -mr-2 p-2 text-[11px] tracking-widest uppercase transition-colors md:hidden"
          >
            {isMobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
    </>
  )
}
