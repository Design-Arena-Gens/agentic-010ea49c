import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MumSupport - Your Motherhood Companion',
  description: 'Honest, non-judgmental support for first-time and young mums',
  manifest: '/manifest.json',
  themeColor: '#f472b6',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
