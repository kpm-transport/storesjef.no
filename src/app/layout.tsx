import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './globals.css'

const roboto = Roboto({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Storesjef.no',
  description: 'Noen har mellomsjef, andre har liten sjef. Hos KPM Transport jobber det bare en storesjef.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no">
      <body className={roboto.className}>{children}</body>
    </html>
  )
}
