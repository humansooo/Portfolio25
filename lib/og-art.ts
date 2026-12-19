import { deflateSync } from 'node:zlib'

/**
 * A still frame of the site's background (Silk pattern, Monochrome palette,
 * dark theme) rendered on the CPU, for social images and icons that cannot run
 * WebGL. It mirrors the fragment shader in components/shader-background.tsx.
 */

interface FieldOptions {
  /** Moment in the animation; picks the shape of the folds. */
  flow?: number
  /** Field centre, in uv units from the image centre (x right, y up). */
  center?: [number, number]
  /** Scale of the folds; larger shows more bands. */
  density?: number
  /** Overall strength of the light, 0..1+. */
  strength?: number
  /** Grain cell size in pixels; 0 turns grain off. */
  grain?: number
}

const BG = 0.039

const fract = (x: number) => x - Math.floor(x)
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function tri(v: number) {
  const t = (Math.floor(v) % 2 === 0 ? 0 : 1) - fract(v)
  return t * t
}

function silk(px: number, py: number, t: number) {
  let x = px
  let y = py
  const x1 = x + 0.45 * Math.sin(1.7 * y + t * 0.6)
  const y1 = y + 0.45 * Math.sin(1.4 * x - t * 0.5)
  x = x1 + 0.22 * Math.sin(3.3 * y1 - t * 0.8 + 1.3)
  y = y1 + 0.22 * Math.cos(2.9 * x1 + t * 0.7)
  return tri(x * 0.75 + t * 0.35)
}

// Deterministic hash, so every build produces the same image.
function hash(x: number, y: number, z: number) {
  let a = fract(x * 0.1031)
  let b = fract(y * 0.103)
  let c = fract(z * 0.0973)
  const d = a * (b + 33.33) + b * (a + 33.33) + c * (c + 33.33)
  a += d
  b += d
  c += d
  return fract((a + b) * c)
}

/** Greyscale field values (0..1) for every pixel, row by row from the top. */
export function renderField(
  width: number,
  height: number,
  {
    flow = 6.4,
    center = [0, 0],
    density = 2.6,
    strength = 1,
    grain = 2,
  }: FieldOptions = {},
) {
  const out = new Float32Array(width * height)
  for (let row = 0; row < height; row++) {
    const fy = height - 1 - row
    for (let col = 0; col < width; col++) {
      const ux = (col + 0.5 - width / 2) / height - center[0]
      const uy = (fy + 0.5 - height / 2) / height - center[1]
      const r = Math.hypot(ux, uy)

      const raw = silk(ux * density, uy * density, flow)
      const ridge = raw * raw * (3 - 2 * raw)
      const clearing = 0.45 + 0.55 * smoothstep(0.08, 0.8, r)
      const vig = 1 - 0.3 * smoothstep(0.45, 1.05, r)
      // Monochrome: the light is pure white, so no colour fringe to mix in.
      let c = BG + ridge ** 1.5 * 0.36 * clearing * vig * strength
      c = c + (c * c * (3 - 2 * c) - c) * 0.35

      if (grain > 0) {
        const gx = Math.floor(col / grain)
        const gy = Math.floor(fy / grain)
        const g = hash(gx, gy, 7) + hash(gx + 17, gy + 17, 10) - 1
        c += g * (0.016 + 0.18 * c * (1 - c))
      }
      out[row * width + col] = Math.min(1, Math.max(0, c))
    }
  }
  return out
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

function crc32(buf: Buffer) {
  let c = 0xffffffff
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type: string, data: Buffer) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

/** Encodes greyscale values (0..1) as an 8-bit greyscale PNG. */
export function encodeGreyPng(
  values: Float32Array,
  width: number,
  height: number,
) {
  const raw = Buffer.alloc((width + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (width + 1)] = 0
    for (let x = 0; x < width; x++) {
      raw[y * (width + 1) + 1 + x] = Math.round(values[y * width + x] * 255)
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 0 // greyscale
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/** The background as a PNG data URL, ready for an <img> in ImageResponse. */
export function fieldDataUrl(
  width: number,
  height: number,
  opts?: FieldOptions,
) {
  const png = encodeGreyPng(renderField(width, height, opts), width, height)
  return `data:image/png;base64,${png.toString('base64')}`
}
