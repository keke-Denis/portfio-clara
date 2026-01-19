import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Clara Manohintsoa - Portfolio',
  description: 'Portfolio professionnel de Clara Manohintsoa, étudiante en Master Agro-Management passionnée par le développement durable',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/profil.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/profil.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/profil.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/profil.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
