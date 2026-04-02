import type { Metadata, Viewport } from 'next'
import { ChakraProvider } from '@chakra-ui/react'
import { Analytics } from '@vercel/analytics/next'
import { SessionProvider } from '@/components/SessionProvider'
import theme from '@/lib/chakra-theme'
import './globals.css'

export const metadata: Metadata = {
  title: 'Curiokitty - Adaptive Survey Platform',
  description: 'AI-driven adaptive surveys that learn and improve with every response',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <ChakraProvider theme={theme}>
          <SessionProvider>
            {children}
            <Analytics />
          </SessionProvider>
        </ChakraProvider>
      </body>
    </html>
  )
}
