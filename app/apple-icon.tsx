import { ImageResponse } from 'next/og'
import { Logo } from '@/lib/og-image'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
      }}
    >
      <Logo size={180} color="#000000" />
    </div>,
    size,
  )
}
