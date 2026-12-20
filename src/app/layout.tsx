import type { Metadata } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import { Geist_Mono, Google_Sans_Flex } from 'next/font/google'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { StructuredData } from '@/components/structured-data'
import { SkipToContent } from '@/components/skip-to-content'
import { Ripple } from '@/components/ui/ripple'
import { TooltipProvider } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { metadata as siteMetadata } from './metadata'
import './globals.css'

import { ClientLayout } from './client-layout'

const googleSans = Google_Sans_Flex({
  subsets: ['latin'],
  axes: ['ROND'],
  variable: '--font-google-sans',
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
        googleSans.variable,
        geistMono.variable
      )}
      suppressHydrationWarning
    >
      <body>
        <StructuredData />
        <ViewTransitions>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <TooltipProvider delayDuration={400}>
              <SkipToContent />
              {/* The navigation rail fills this space on large screens */}
              <div className="lg:pl-24">
                <Header />
                <ClientLayout>
                  <main id="main-content" className="site-shell pt-2 sm:pt-3">
                    {children}
                  </main>
                  <Footer />
                </ClientLayout>
              </div>
              <Ripple />
              <Toaster />
            </TooltipProvider>
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </ViewTransitions>
      </body>
    </html>
  )
}
