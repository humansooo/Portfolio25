import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { building, site, user } from '@/constants/data'
import { INK, LOGO_PATH, PAPER } from '@/lib/brand'
import { fieldDataUrl } from '@/lib/og-art'

export const ogSize = { width: 1200, height: 630 }
export const ogAlt = `${user.name}: building software with nothing obvious to knock`

const MUTED = '#a3a3a3'
const FAINT = '#737373'

export function Logo({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512">
      <path d={LOGO_PATH} fill={color} />
    </svg>
  )
}

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file))

async function loadFonts() {
  const [serif, serifItalic, mono] = await Promise.all([
    font('instrument-serif', 'instrument-serif-latin-400-normal.woff'),
    font('instrument-serif', 'instrument-serif-latin-400-italic.woff'),
    font('geist-mono', 'geist-mono-latin-500-normal.woff'),
  ])
  return [
    {
      name: 'Serif',
      data: serif,
      weight: 400 as const,
      style: 'normal' as const,
    },
    {
      name: 'Serif',
      data: serifItalic,
      weight: 400 as const,
      style: 'italic' as const,
    },
    {
      name: 'Mono',
      data: mono,
      weight: 500 as const,
      style: 'normal' as const,
    },
  ]
}

const label = {
  fontFamily: 'Mono',
  fontSize: 17,
  letterSpacing: 3.4,
  textTransform: 'uppercase' as const,
}

/** Social card shared by Open Graph and X: the site's hero, as a still. */
export async function renderOgImage() {
  const { width, height } = ogSize
  const host = new URL(site.url).host
  const now = building[0]
  const background = fieldDataUrl(width, height, {
    flow: 6.4,
    center: [0.3, 0],
    strength: 1.6,
  })

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        background: INK,
        color: PAPER,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={background}
        width={width}
        height={height}
        alt=""
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          background:
            'linear-gradient(0deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0) 32%), linear-gradient(90deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.7) 42%, rgba(10,10,10,0) 78%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          padding: '64px 80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Logo size={44} color={PAPER} />
          <div style={{ ...label, color: MUTED }}>{host}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ ...label, color: MUTED }}>
            {`${user.name} · ${user.title}`}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 28,
              fontFamily: 'Serif',
              fontSize: 92,
              lineHeight: 1.04,
              letterSpacing: -1,
            }}
          >
            <span>Building software with</span>
            <span style={{ display: 'flex' }}>
              <span style={{ fontStyle: 'italic' }}>nothing obvious</span>
              <span>&nbsp;to knock.</span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {now ? (
            <div
              style={{
                ...label,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                color: MUTED,
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 9,
                  background: PAPER,
                }}
              />
              {`Now building ${now.title} · ${now.org}`}
            </div>
          ) : (
            <div />
          )}
          <div style={{ ...label, color: FAINT }}>
            React Native · NestJS · TypeScript
          </div>
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await loadFonts() },
  )
}
