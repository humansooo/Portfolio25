import type React from 'react'
import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/lib/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { ThemeToggle } from '@/components/theme-toggle'
import { ShaderToggle } from '@/components/shader-toggle'
import ShaderBackground from '@/components/shader-background'
import SmoothScroll from '@/components/smooth-scroll'
import { site, user } from '@/constants/data'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans-face',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif-face',
  weight: ['400'],
  style: ['normal', 'italic'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono-face',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  applicationName: site.title,
  description: site.description,
  keywords: [
    'Himanshu Suthar',
    'Full Stack Developer',
    'Mobile Developer',
    'React Native',
    'NestJS',
    'TypeScript',
    'FastAPI',
    'Next.js',
    'CI/CD',
    'Healthtech',
    'SaaS',
  ],
  alternates: {
    canonical: '/',
  },
  creator: user.name,
  category: 'technology',
  formatDetection: {
    email: true,
    telephone: true,
  },
  authors: [
    {
      name: user.name,
      url: user.linkedin,
    },
  ],
  generator: 'Next.js',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: site.title,
    description:
      'Full Stack and Mobile Developer with 3+ years building scalable web and mobile applications across healthtech, mobility, and SaaS.',
    url: '/',
    siteName: site.title,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description:
      'Full Stack and Mobile Developer with 3+ years building scalable web and mobile applications across healthtech, mobility, and SaaS.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: user.name,
      jobTitle: user.title,
      description: site.description,
      url: site.url,
      image: `${site.url}/opengraph-image`,
      email: `mailto:${user.email}`,
      worksFor: { '@type': 'Organization', name: 'FAE Bikes' },
      sameAs: [user.github, user.linkedin],
      knowsAbout: [
        'React',
        'React Native',
        'Next.js',
        'NestJS',
        'TypeScript',
        'FastAPI',
        'PostgreSQL',
        'CI/CD',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.title,
      url: site.url,
      inLanguage: 'en',
      publisher: { '@id': `${site.url}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      isPartOf: { '@id': `${site.url}/#website` },
      mainEntity: { '@id': `${site.url}/#person` },
    },
  ],
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <body className="overflow-x-hidden antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ShaderBackground />
          <SmoothScroll>{children}</SmoothScroll>
          <Toaster position="top-right" duration={5000} />
          <div className="fixed right-4 bottom-4 z-50 flex items-center gap-2">
            <ShaderToggle />
            <ThemeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
