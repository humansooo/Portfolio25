import { ImageResponse } from 'next/og'
import { site, user } from '@/constants/data'

export const ogSize = { width: 1200, height: 630 }
export const ogAlt = site.title

const LOGO_PATH =
  'M293.001 135H380V375H290.921C290.921 365.049 287.282 356.607 280.003 349.675C272.84 342.631 264.116 339.109 253.834 339.109C243.551 339.109 234.828 342.631 227.665 349.675C220.386 356.607 216.746 365.049 216.746 375H132V135H218.999C218.999 144.951 222.581 153.393 229.744 160.325C237.023 167.369 245.746 170.891 255.913 170.891C266.196 170.891 274.977 167.369 282.256 160.325C289.419 153.393 293.001 144.951 293.001 135Z'

export function Logo({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512">
      <path d={LOGO_PATH} fill={color} />
    </svg>
  )
}

export function renderOgImage() {
  const host = new URL(site.url).host

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#0a0a0a',
        color: '#fafafa',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72,
            height: 72,
            borderRadius: 36,
            background: '#fafafa',
          }}
        >
          <Logo size={64} color="#0a0a0a" />
        </div>
        <div style={{ fontSize: 28, color: '#a3a3a3' }}>{host}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
          {user.name}
        </div>
        <div style={{ fontSize: 40, color: '#d4d4d4' }}>
          Full Stack &amp; Mobile Developer
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, fontSize: 26, color: '#a3a3a3' }}>
        {['React', 'React Native', 'NestJS', 'TypeScript', 'Next.js'].map(
          (s) => (
            <div
              key={s}
              style={{
                display: 'flex',
                padding: '8px 20px',
                border: '1px solid #404040',
                borderRadius: 999,
              }}
            >
              {s}
            </div>
          ),
        )}
      </div>
    </div>,
    ogSize,
  )
}
