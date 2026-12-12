import type { Metadata } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import { Geist_Mono, Instrument_Sans, Funnel_Display } from 'next/font/google'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { StructuredData } from '@/components/structured-data'
import { SkipToContent } from '@/components/skip-to-content'
import { cn } from '@/lib/utils'
import { metadata as siteMetadata } from './metadata'
import './globals.css'

import { ClientLayout } from './client-layout'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument-sans'
})

const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  variable: '--font-funnel-display',
  display: 'swap'
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap'
})

export const metadata: Metadata = siteMetadata

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn(
        'font-sans antialiased overflow-y-scroll',
        instrumentSans.variable,
        funnelDisplay.variable,
        geistMono.variable
      )}
      suppressHydrationWarning
    >
      <body>
        <StructuredData />
        <ViewTransitions>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              <SkipToContent />
              <Header />
              <ClientLayout>
                <main id="main-content" className="site-shell pt-2 sm:pt-3">
                {children}
              </main>
                <Footer />
              </ClientLayout>
            <Toaster />
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </ViewTransitions>
      </body>
    </html>
  )
}
