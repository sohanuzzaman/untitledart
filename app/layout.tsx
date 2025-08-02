import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Untitled Art Gallery - Claes Lundin',
  description: 'Contemporary art gallery featuring works by Claes Lundin across geometric, abstract, and contemporary series',
  keywords: 'art, gallery, contemporary art, Claes Lundin, geometric art, abstract art, prints',
  authors: [{ name: 'Untitled Art Gallery' }],
  openGraph: {
    title: 'Untitled Art Gallery - Claes Lundin',
    description: 'Contemporary art gallery featuring works by Claes Lundin',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/Untitled-art-logo.png',
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-white text-black min-h-screen">
        {children}
      </body>
    </html>
  )
}
