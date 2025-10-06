import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { VitalsProvider } from "@/contexts/vitals-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { ErrorBoundary } from "@/components/error-boundary"
import type React from "react"
import { Suspense } from "react"
import dynamic from "next/dynamic"
import "./globals.css"

// Lazy load analytics to improve initial bundle size
const VercelAnalytics = dynamic(() => import("@vercel/analytics/react").then((mod) => mod.Analytics), {
  ssr: false,
})

export const metadata: Metadata = {
  title: "HayoVitals - Remote Patient Monitoring",
  description: "Advanced remote patient monitoring that helps healthcare providers track vital signs, receive instant alerts, and deliver better care from anywhere. HIPAA compliant with real-time monitoring.",
  keywords: ["patient monitoring", "remote healthcare", "vital signs", "telemedicine", "healthcare technology", "RPM"],
  authors: [{ name: "HayoVitals Team" }],
  creator: "HayoVitals",
  publisher: "HayoVitals",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://hayovitals.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "HayoVitals - Remote Patient Monitoring",
    description: "Monitor patients remotely, in real time with advanced healthcare technology.",
    url: "https://hayovitals.app",
    siteName: "HayoVitals",
    images: [
      {
        url: "/modern-medical-dashboard-with-patient-vitals-chart.jpg",
        width: 1200,
        height: 630,
        alt: "HayoVitals Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HayoVitals - Remote Patient Monitoring",
    description: "Monitor patients remotely, in real time with advanced healthcare technology.",
    images: ["/modern-medical-dashboard-with-patient-vitals-chart.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ErrorBoundary>
          <Suspense fallback={null}>
            <ThemeProvider>
              <VitalsProvider>{children}</VitalsProvider>
            </ThemeProvider>
          </Suspense>
        </ErrorBoundary>
        <VercelAnalytics />
      </body>
    </html>
  )
}
