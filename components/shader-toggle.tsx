'use client'

import * as Popover from '@radix-ui/react-popover'
import { motion, MotionConfig } from 'motion/react'
import { useSyncExternalStore, type ReactNode } from 'react'
import {
  PALETTES,
  PATTERNS,
  paletteById,
  updateShaderSettings,
  useShaderSettings,
  type PatternId,
} from '@/lib/shader-bg-store'
import { cn } from '@/lib/utils'

const noopSubscribe = () => () => {}
const spring = {
  type: 'spring',
  stiffness: 520,
  damping: 38,
  mass: 0.7,
} as const

/** Small line drawings of each pattern, drawn in currentColor. */
const PATTERN_ART: Record<PatternId, ReactNode> = {
  ridges: (
    <>
      <path d="M-2 30 C 10 18, 26 16, 42 22" />
      <path d="M-2 22 C 10 10, 26 8, 42 14" />
      <path d="M-2 14 C 10 2, 26 0, 42 6" />
    </>
  ),
  rings: (
    <>
      <circle cx="20" cy="16" r="4" />
      <circle cx="20" cy="16" r="9" />
      <circle cx="20" cy="16" r="14" />
    </>
  ),
  silk: (
    <>
      <path d="M-2 9 C 8 3, 14 15, 22 9 S 36 3, 42 9" />
      <path d="M-2 17 C 8 11, 14 23, 22 17 S 36 11, 42 17" />
      <path d="M-2 25 C 8 19, 14 31, 22 25 S 36 19, 42 25" />
    </>
  ),
  swirl: (
    <path d="M20 16 m0 -2 a2 2 0 1 1 -2 2 a4.5 4.5 0 1 1 4.5 4.5 a7.5 7.5 0 1 1 -7.5 -7.5 a11 11 0 1 1 11 11" />
  ),
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-geist-mono text-muted-foreground mb-2.5 text-[10px] tracking-[0.18em] uppercase">
        {title}
      </p>
      {children}
    </div>
  )
}

export function ShaderToggle() {
  const { enabled, pattern, palette } = useShaderSettings()
  const active = paletteById(palette)
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )

  return (
    <MotionConfig transition={spring} reducedMotion="user">
      <Popover.Root>
        <Popover.Trigger asChild>
          <button
            type="button"
            aria-label="Background settings"
            title="Background settings"
            className={cn(
              'group border-border/80 bg-background/70 hover:border-foreground/30 data-[state=open]:border-foreground/40 relative flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-[border-color,opacity] duration-300',
              !mounted && 'opacity-0',
            )}
          >
            {/* A live swatch of the current palette */}
            <span
              aria-hidden="true"
              className={cn(
                'ring-foreground/15 h-4 w-4 rounded-full ring-1 transition-all duration-500 ease-out group-hover:scale-110 group-data-[state=open]:rotate-180',
                !enabled && 'scale-75 opacity-50 grayscale',
              )}
              style={{ background: active.swatch }}
            />
            <span
              aria-hidden="true"
              className={cn(
                'bg-foreground/70 absolute h-px w-5 rotate-45 rounded-full transition-transform duration-300 ease-out',
                enabled ? 'scale-x-0' : 'scale-x-100',
              )}
            />
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            side="top"
            align="end"
            sideOffset={12}
            collisionPadding={16}
            className="settings-panel border-border/70 bg-background/75 text-foreground z-50 w-[272px] rounded-[20px] border p-1.5 shadow-[0_18px_50px_-12px_rgb(0_0_0/0.25)] backdrop-blur-2xl backdrop-saturate-150 outline-none"
          >
            <div className="flex items-center justify-between px-3 pt-2.5 pb-3">
              <div className="min-w-0">
                <p className="text-sm font-medium tracking-tight">Background</p>
                <p className="text-muted-foreground truncate text-xs">
                  {enabled
                    ? `${PATTERNS.find((p) => p.id === pattern)?.label} · ${active.label}`
                    : 'Off'}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                aria-label="Animated background"
                onClick={() => updateShaderSettings({ enabled: !enabled })}
                className={cn(
                  'relative flex h-[22px] w-[38px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-300',
                  enabled
                    ? 'bg-foreground justify-end'
                    : 'bg-foreground/15 justify-start',
                )}
              >
                <motion.span
                  layout
                  className="bg-background block h-4 w-4 rounded-full shadow-sm"
                />
              </button>
            </div>

            <motion.div
              animate={{ opacity: enabled ? 1 : 0.4 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'bg-foreground/[0.035] space-y-5 rounded-[14px] p-3',
                !enabled && 'pointer-events-none',
              )}
              aria-disabled={!enabled}
            >
              <Section title="Pattern">
                <div className="grid grid-cols-4 gap-1.5">
                  {PATTERNS.map((p) => {
                    const selected = pattern === p.id
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={selected}
                        tabIndex={enabled ? 0 : -1}
                        onClick={() => updateShaderSettings({ pattern: p.id })}
                        className={cn(
                          'group/p relative flex flex-col items-center gap-1.5 rounded-xl px-1 pt-2 pb-1.5 transition-colors duration-200',
                          selected
                            ? 'text-foreground'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pattern-pill"
                            className="bg-background ring-border/80 absolute inset-0 rounded-xl shadow-sm ring-1"
                          />
                        )}
                        <svg
                          viewBox="0 0 40 32"
                          aria-hidden="true"
                          className="relative h-7 w-9 overflow-visible transition-transform duration-300 group-hover/p:scale-105"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.6}
                          strokeLinecap="round"
                        >
                          {PATTERN_ART[p.id]}
                        </svg>
                        <span className="relative text-[11px] leading-none">
                          {p.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </Section>

              <Section title="Palette">
                <div className="flex items-center justify-between px-1">
                  {PALETTES.map((p) => {
                    const selected = palette === p.id
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={selected}
                        aria-label={p.label}
                        title={p.label}
                        tabIndex={enabled ? 0 : -1}
                        onClick={() => updateShaderSettings({ palette: p.id })}
                        className="group/s relative flex h-11 w-11 items-center justify-center rounded-full"
                      >
                        {selected && (
                          <motion.span
                            layoutId="palette-ring"
                            className="ring-foreground/70 absolute inset-0.5 rounded-full ring-[1.5px]"
                          />
                        )}
                        <span
                          className={cn(
                            'h-8 w-8 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)] transition-transform duration-300 ease-out',
                            selected ? 'scale-90' : 'group-hover/s:scale-105',
                          )}
                          style={{ background: p.swatch }}
                        />
                      </button>
                    )
                  })}
                </div>
              </Section>
            </motion.div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </MotionConfig>
  )
}
