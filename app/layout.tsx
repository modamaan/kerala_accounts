import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kerala Food & Home Stuff - Supermarket Showcase',
  description: 'Your Premium Supermarket for authentic Kerala flavors and home essentials',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-poppins">
        {children}
      </body>
    </html>
  )
}
