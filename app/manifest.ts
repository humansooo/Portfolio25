import type { MetadataRoute } from 'next'
import { site, user } from '@/constants/data'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: user.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0a0a0a',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  }
}
