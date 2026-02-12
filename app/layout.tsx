import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VolConnect - Connect with NGOs, Make a Difference',
  description: 'A location-based platform that connects verified NGOs with volunteers for real-time event opportunities',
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