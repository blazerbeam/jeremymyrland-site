import type { Metadata } from 'next'
import { Source_Serif_4, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import './globals.css'

const sourceSerif = Source_Serif_4({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
});

const sourceSans = Source_Sans_3({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jeremymyrland.com'),
  title: 'Jeremy Myrland | Senior Product Leader',
  description: '15 years of product leadership at Nike, Workday, Wayfair, and Apple, plus Roost and other things I build in Lake Oswego.',
  // Icons come from the app/ file convention (icon.svg, icon.png, apple-icon.png).
  // The block that used to sit here pointed at four files that were never
  // committed, so every request 404'd and browsers fell back to the globe.
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased">
        <Navigation />
        <div className="min-h-screen">
          {children}
        </div>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
