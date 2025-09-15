import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'VidoCraft Blitz',
  description: 'Generate professional videos in minutes, no studio needed.',
  keywords: ['video', 'generation', 'creator', 'social media', 'farcaster'],
  authors: [{ name: 'VidoCraft Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-bg text-text-primary min-h-screen`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(220 36% 18%)',
                color: 'hsl(0 0% 95%)',
                border: '1px solid hsl(220 10% 70%)',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}

