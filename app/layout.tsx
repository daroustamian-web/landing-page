import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import CustomCursor from '@/components/CustomCursor'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Compassionate In-Home Senior Care | Comfort Home Care',
  description:
    'Trusted in-home care for your loved ones. Licensed, background-checked caregivers who feel like family. Get your free consultation today.',
  keywords: [
    'in-home senior care',
    'elderly care',
    'home health care',
    'caregiver services',
    'dementia care',
    'alzheimers care',
    'respite care',
    '24 hour home care',
  ],
  openGraph: {
    title: 'Compassionate In-Home Senior Care | Comfort Home Care',
    description:
      'Trusted in-home care for your loved ones. Licensed, background-checked caregivers who feel like family.',
    type: 'website',
  },
}

// Replace with your actual GA4 Measurement ID
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Fraunces font from Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&display=swap"
          rel="stylesheet"
        />
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_title: document.title,
              page_location: window.location.href,
            });
          `}
        </Script>
      </head>
      <body className={`${inter.className} antialiased`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
