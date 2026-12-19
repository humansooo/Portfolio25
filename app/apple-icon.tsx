import { ImageResponse } from 'next/og'
import { INK, PAPER } from '@/lib/brand'
import { Logo } from '@/lib/og-image'
import { fieldDataUrl } from '@/lib/og-art'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  const background = fieldDataUrl(180, 180, {
    flow: 6.4,
    density: 3.4,
    strength: 1.1,
    grain: 1,
  })

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: INK,
      }}
    >
      {}
      <img
        src={background}
        width={180}
        height={180}
        alt=""
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
      <Logo size={92} color={PAPER} />
    </div>,
    size,
  )
}
