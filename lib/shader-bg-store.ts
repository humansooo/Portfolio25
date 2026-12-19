'use client'

import { useSyncExternalStore } from 'react'

export const PATTERNS = [
  { id: 'ridges', label: 'Ridges' },
  { id: 'rings', label: 'Rings' },
  { id: 'silk', label: 'Silk' },
  { id: 'swirl', label: 'Swirl' },
] as const

type Vec3 = [number, number, number]

/**
 * Cosine palettes: colour = base + amp * cos(2π · phase). `sat` scales how
 * much hue survives (0 = greyscale). `swatch` is a CSS preview for the UI.
 */
export const PALETTES = [
  {
    id: 'iridescent',
    label: 'Iridescent',
    base: [0.56, 0.5, 0.98] as Vec3,
    amp: [0.38, -0.2, 0.02] as Vec3,
    sat: 1,
    swatch: 'linear-gradient(135deg, #5fd0f5, #8f8cff, #d77fe8)',
  },
  {
    id: 'mono',
    label: 'Monochrome',
    base: [0.4, 0.4, 0.4] as Vec3,
    amp: [0, 0, 0] as Vec3,
    sat: 0,
    swatch: 'linear-gradient(135deg, #f4f4f5, #a1a1aa, #3f3f46)',
  },
  {
    id: 'sunset',
    label: 'Sunset',
    base: [0.92, 0.52, 0.5] as Vec3,
    amp: [0.08, 0.22, -0.18] as Vec3,
    sat: 1,
    swatch: 'linear-gradient(135deg, #ffbd52, #f2777f, #d64dad)',
  },
  {
    id: 'aurora',
    label: 'Aurora',
    base: [0.3, 0.8, 0.7] as Vec3,
    amp: [-0.2, 0.15, -0.2] as Vec3,
    sat: 1,
    swatch: 'linear-gradient(135deg, #1af27f, #4cc9b0, #80a6e6)',
  },
] as const

export type PatternId = (typeof PATTERNS)[number]['id']
export type PaletteId = (typeof PALETTES)[number]['id']

export interface ShaderSettings {
  enabled: boolean
  pattern: PatternId
  palette: PaletteId
}

const DEFAULTS: ShaderSettings = {
  enabled: true,
  pattern: 'silk',
  palette: 'mono',
}

const KEY = 'bg-shader'
const listeners = new Set<() => void>()
let cache: ShaderSettings | null = null

function read(): ShaderSettings {
  if (cache) return cache
  let next = DEFAULTS
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === 'off') next = { ...DEFAULTS, enabled: false }
    else if (raw) {
      const parsed = JSON.parse(raw) as Partial<ShaderSettings>
      next = {
        enabled: parsed.enabled ?? DEFAULTS.enabled,
        pattern: PATTERNS.some((p) => p.id === parsed.pattern)
          ? parsed.pattern!
          : DEFAULTS.pattern,
        palette: PALETTES.some((p) => p.id === parsed.palette)
          ? parsed.palette!
          : DEFAULTS.palette,
      }
    }
  } catch {}
  cache = next
  return next
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function updateShaderSettings(patch: Partial<ShaderSettings>) {
  cache = { ...read(), ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(cache))
  } catch {}
  listeners.forEach((l) => l())
}

/** Background shader settings; on by default, persisted in localStorage. */
export function useShaderSettings() {
  return useSyncExternalStore(subscribe, read, () => DEFAULTS)
}

export function patternIndex(id: PatternId) {
  return PATTERNS.findIndex((p) => p.id === id)
}

export function paletteById(id: PaletteId) {
  return PALETTES.find((p) => p.id === id) ?? PALETTES[0]
}
