import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import { siteUrl } from '@/lib/site'
import './globals.css'

const noto = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'クエストスフィアスクール | クエストスフィア株式会社 DX推進動画学習',
    template: '%s | クエストスフィアスクール',
  },
  description:
    'クエストスフィア株式会社が運営するクエストスフィアスクール。Power Platform（PowerApps / Power Automate / Power BI）の操作を動画で学び、ノーコードでの業務内製化を支援します。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'クエストスフィアスクール',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={noto.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
