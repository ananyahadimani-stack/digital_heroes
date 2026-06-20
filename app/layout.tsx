import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PositionCalc - Trading Position Size Calculator',
  description:
    'Free position size calculator for traders. Calculate risk amount, position size and capital requirement instantly.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}