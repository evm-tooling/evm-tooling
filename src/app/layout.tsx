import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeContext'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'EVM Tooling — Open Source Developer Tools for Ethereum',
  description:
    'Decode transactions, parse ABIs, and interact with any EVM chain. Backend-first developer tools built for reliability at scale.',
  keywords: [
    'EVM',
    'Ethereum',
    'developer tools',
    'ABI',
    'decoder',
    'blockchain',
    'open source',
    'TypeScript',
    'RPC',
  ],
  openGraph: {
    title: 'EVM Tooling — Open Source Developer Tools for Ethereum',
    description:
      'Decode transactions, parse ABIs, and interact with any EVM chain. Backend-first developer tools built for reliability at scale.',
    type: 'website',
    url: 'https://evm-tooling.tools',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EVM Tooling — Open Source Developer Tools for Ethereum',
    description:
      'Decode transactions, parse ABIs, and interact with any EVM chain. Backend-first developer tools built for reliability at scale.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1729' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'EVM Tooling',
              url: 'https://evm-tooling.tools',
              description: 'Open source developer tools for the EVM ecosystem.',
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
