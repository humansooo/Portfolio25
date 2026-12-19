'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import {
  paletteById,
  patternIndex,
  useShaderSettings,
  type ShaderSettings,
} from '@/lib/shader-bg-store'

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`

// Banded light field with film grain.
// Every pattern produces a scalar that is folded into soft triangular bands;
// colour follows band height like thin-film interference, from a cosine
// palette. Dark mode adds light to a black surface; light mode lays the same
// hues down as pastel ink on white.
//   0 ridges: parallel bands bent by noise of r² into sweeping arcs
//   1 rings:  concentric ripples drifting outward, gently wobbling
//   2 silk:   a plane folded by two layers of sine drift
//   3 swirl:  four spiral arms turning slowly
const FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uFlow;
uniform float uIntro;
uniform float uLight;
uniform float uGrain;
uniform vec3 uBg;
uniform float uPatA;
uniform float uPatB;
uniform float uPatMix;
uniform vec3 uPalBase;
uniform vec3 uPalAmp;
uniform float uSat;
uniform float uLane; // half-width of the reading column, in uv units
uniform float uScroll; // eased page scroll progress, 0 at top to 1 at bottom
out vec4 outColor;

const float TAU = 6.28318530718;

float h1(float n) {
  return fract(sin(n * 91.3458) * 47453.5453) * 2.0 - 1.0;
}

float wobble(float x) {
  float i = floor(x);
  float f = x - i;
  float q = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(h1(i), h1(i + 1.0), q) * 0.5;
}

float tri(float v) {
  float t = mod(floor(v), 2.0) - fract(v);
  return t * t;
}

float field(float id, vec2 p, vec2 dir, float t) {
  if (id < 0.5) {
    p += (wobble(dot(p, p)) + t) * dir;
    return tri(dot(p, dir));
  }
  float r = length(p);
  float a = atan(p.y, p.x);
  if (id < 1.5) {
    float w = 0.22 * sin(a * 3.0 + t * 0.9) + 0.12 * sin(a * 5.0 - t * 1.3);
    return tri(r * 1.5 - t * 0.55 + w * smoothstep(0.0, 1.2, r));
  }
  if (id < 2.5) {
    p += 0.45 * vec2(sin(1.7 * p.y + t * 0.6), sin(1.4 * p.x - t * 0.5));
    p += 0.22 * vec2(sin(3.3 * p.y - t * 0.8 + 1.3), cos(2.9 * p.x + t * 0.7));
    return tri(dot(p, dir) * 0.75 + t * 0.35);
  }
  return tri(a / TAU * 4.0 + r * 1.3 - t * 0.45 + wobble(r * r * 0.6) * 0.8);
}

vec3 palette(float ph) {
  vec3 c = uPalBase + uPalAmp * cos(TAU * ph);
  float l = dot(c, vec3(1.0 / 3.0));
  return mix(vec3(l), c, uSat);
}

float grainHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float r = length(uv);

  // Scrolling the page turns the field a few degrees, eases it in slightly and
  // drifts the hue: enough to feel alive, never enough to pull focus.
  float zoom = mix(0.72, 1.0, uIntro) * (1.0 + 0.12 * uScroll);
  float ang = mix(-0.35, 0.0, uIntro) + 0.4 * uScroll;
  vec2 dir = vec2(cos(ang), sin(ang));
  vec2 p = uv * 2.6 * zoom;

  float raw = field(uPatA, p, dir, uFlow);
  if (uPatMix > 0.0) raw = mix(raw, field(uPatB, p, dir, uFlow), uPatMix);
  float ridge = raw * raw * (3.0 - 2.0 * raw);

  float clearing = 0.45 + 0.55 * smoothstep(0.08, 0.8, r);
  // Quieten the field behind the reading column so text stays legible.
  float lane = 1.0 - 0.45 * (1.0 - smoothstep(uLane, uLane + 0.2, abs(uv.x)));
  float contrast = uIntro * clearing * lane;
  float vig = 1.0 - 0.3 * smoothstep(0.45, 1.05, r);

  float ph = ridge * 0.5 + dot(uv, vec2(0.35, 0.2)) + uFlow * 0.08 + uScroll * 0.2;
  vec3 hue = palette(ph);
  vec3 fringe = mix(vec3(1.0), hue * 1.7, 0.75 * uSat);
  float core = 0.35 * ridge * ridge * ridge;

  vec3 darkC = uBg + pow(ridge, 1.5) * 0.36 * contrast * vig * mix(fringe, vec3(1.0), core);

  float ink = pow(ridge, 1.3) * 0.75 * contrast * vig;
  float l = dot(hue, vec3(1.0 / 3.0));
  vec3 pigment = clamp(l + (hue - l) * 2.0, 0.0, 1.0);
  vec3 lightC = uBg - ink * (1.0 - 0.75 * pigment);

  vec3 c = mix(darkC, lightC, uLight);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.35);

  // Grain: chunky cells, re-rolled 24 times a second, strongest in midtones.
  float frame = floor(uTime * 24.0);
  vec2 cell = floor(gl_FragCoord.xy / uGrain);
  float g = grainHash(vec3(cell, frame)) + grainHash(vec3(cell + 17.0, frame + 3.0)) - 1.0;
  float shade = dot(c, vec3(1.0 / 3.0));
  c += g * (0.016 + 0.045 * 4.0 * shade * (1.0 - shade));

  // Sub-visible dither against banding.
  vec2 dp = gl_FragCoord.xy + 5.588238 * mod(frame, 64.0);
  c += (fract(52.9829189 * fract(0.06711056 * dp.x + 0.00583715 * dp.y)) - 0.5) / 255.0;

  outColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}
`

const BG_LIGHT: [number, number, number] = [1, 1, 1]
const BG_DARK: [number, number, number] = [0.039, 0.039, 0.039]
const MAX_PIXELS = 4e6
const INTRO_MS = 1800

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(s))
    gl.deleteShader(s)
    return null
  }
  return s
}

export default function ShaderBackground() {
  const settings = useShaderSettings()
  const { enabled } = settings
  const { resolvedTheme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lightRef = useRef(1)
  const settingsRef = useRef<ShaderSettings>(settings)
  const kickRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    lightRef.current = resolvedTheme === 'dark' ? 0 : 1
    settingsRef.current = settings
    kickRef.current?.()
  }, [resolvedTheme, settings])

  // Lets CSS adapt to the shader (text contrast, fade strips).
  useEffect(() => {
    document.documentElement.dataset.shader = enabled ? 'on' : 'off'
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
    })
    if (!gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const prog = gl.createProgram()!
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)

    const u = (n: string) => gl.getUniformLocation(prog, n)
    const uRes = u('uRes')
    const uTime = u('uTime')
    const uFlow = u('uFlow')
    const uIntro = u('uIntro')
    const uLight = u('uLight')
    const uGrain = u('uGrain')
    const uBg = u('uBg')
    const uPatA = u('uPatA')
    const uPatB = u('uPatB')
    const uPatMix = u('uPatMix')
    const uPalBase = u('uPalBase')
    const uPalAmp = u('uPalAmp')
    const uSat = u('uSat')
    const uScroll = u('uScroll')
    const uLane = u('uLane')

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth)
      const h = Math.max(1, canvas.clientHeight)
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(MAX_PIXELS / (w * h)),
      )
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uGrain, Math.max(1, (canvas.width / w) * 1.4))
      gl.uniform1f(uLane, Math.min(672, w) / 2 / h)
    }
    resize()
    window.addEventListener('resize', resize)

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let light = lightRef.current
    let flow = 4
    let last = performance.now()
    const start = last
    let raf = 0

    // Pattern crossfade: draw `patA`, blending into `patB` as `patMix` → 1.
    let patA = patternIndex(settingsRef.current.pattern)
    let patB = patA
    let patMix = 0
    // Palette uniforms ease toward the selected palette.
    const pal0 = paletteById(settingsRef.current.palette)
    const base = [...pal0.base]
    const amp = [...pal0.amp]
    let sat: number = pal0.sat
    // Scroll is eased so the field glides after the page instead of tracking it.
    let scrollY = window.scrollY

    const frame = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      light += (lightRef.current - light) * (1 - Math.exp(-dt * 6))
      if (reduced) light = lightRef.current
      else flow += dt * 0.32

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const prevScroll = scrollY
      scrollY += (window.scrollY - scrollY) * (1 - Math.exp(-dt * 4))
      // Scrolling also nudges the bands along a touch (≈0.9 s of drift per 1000px).
      if (!reduced) flow += (scrollY - prevScroll) * 0.00028
      const scroll = Math.min(1, Math.max(0, scrollY / maxScroll))

      const k = reduced ? 1 : 1 - Math.exp(-dt * 4)
      const target = patternIndex(settingsRef.current.pattern)
      if (target !== patB) {
        // A new choice mid-fade starts from whatever is most visible now.
        if (patMix > 0.5) patA = patB
        patB = target
        patMix = patA === patB ? 0 : patMix > 0.5 ? 0 : patMix
      }
      if (patA !== patB) {
        patMix = reduced ? 1 : Math.min(1, patMix + dt / 0.9)
        if (patMix >= 1) {
          patA = patB
          patMix = 0
        }
      }
      const pal = paletteById(settingsRef.current.palette)
      for (let i = 0; i < 3; i++) {
        base[i] += (pal.base[i] - base[i]) * k
        amp[i] += (pal.amp[i] - amp[i]) * k
      }
      sat += (pal.sat - sat) * k

      const p = reduced ? 1 : Math.min(1, (now - start) / INTRO_MS)
      const intro = 1 - Math.pow(1 - p, 3)
      const bg = BG_LIGHT.map((v, i) => BG_DARK[i] + (v - BG_DARK[i]) * light)

      gl.uniform1f(uTime, (now - start) / 1000)
      gl.uniform1f(uFlow, flow)
      gl.uniform1f(uIntro, intro)
      gl.uniform1f(uLight, light)
      gl.uniform3f(uBg, bg[0], bg[1], bg[2])
      gl.uniform1f(uPatA, patA)
      gl.uniform1f(uPatB, patB)
      gl.uniform1f(uPatMix, patMix * patMix * (3 - 2 * patMix))
      gl.uniform3f(uPalBase, base[0], base[1], base[2])
      gl.uniform3f(uPalAmp, amp[0], amp[1], amp[2])
      gl.uniform1f(uSat, sat)
      gl.uniform1f(uScroll, reduced ? 0 : scroll)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduced) raf = requestAnimationFrame(frame)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(frame)

    // Reduced motion draws one still frame; redraw it when the theme flips.
    kickRef.current = () => {
      if (!reduced) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      kickRef.current = null
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="shader-bg pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
