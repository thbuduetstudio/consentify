import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'Consentify | Tout ce qui protège votre activité',
  description: 'Signatures, validations, photos, suivi et historique client. Consentify centralise chaque étape importante de votre relation client.',
  generator: 'v0.app',
  keywords: ['consentement', 'signature digitale', 'validation', 'traçabilité', 'SaaS', 'France'],
  icons: {
  icon: "/images/consentify-logo.png",
  apple: "/images/consentify-logo.png",
  },
}

export const viewport: Viewport = {
  themeColor: '#3C504B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
