import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/caveat'

import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Satria Imka | Video Editor & Data Science Student',
  description:
    'Portofolio resmi Satria Imka, mahasiswa Komputasi Statistik Politeknik Statistika STIS. Menampilkan karya Video Editing (After Movie, Speedramp, Motion) dan perjalanan belajar Data Science.',
  icons: {
    icon: '/images/brand/satria-icon-512.png',
    apple: '/images/brand/satria-icon-512.png'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='id' suppressHydrationWarning>
      <body className='bg-background text-foreground min-h-dvh antialiased selection:bg-primary/20 selection:text-foreground'>
        <a
          href='#main-content'
          className='bg-primary text-primary-foreground sr-only fixed top-3 left-3 z-[100] rounded-md px-4 py-2 text-sm font-semibold focus:not-sr-only'
        >
          Lewati ke konten utama
        </a>
        <ThemeProvider attribute='class' defaultTheme='light' enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
