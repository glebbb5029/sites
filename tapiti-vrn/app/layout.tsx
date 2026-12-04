import type { Metadata, Viewport } from 'next'
import { Manrope, Nunito } from 'next/font/google'
import { asset } from '@/lib/assets'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-manrope', display: 'swap' })
const nunito = Nunito({ subsets: ['latin', 'cyrillic'], variable: '--font-nunito', display: 'swap' })

export const metadata: Metadata = {
  title: 'TapiTi — бабл-ти и кофе в Воронеже',
  description: 'Бабл-ти со свежей тапиокой, фруктовые чаи и кофе в Воронеже. Выбирай напиток, собирай свой микс и находи ближайшую кофейню TapiTi.',
  icons: { icon: { url: asset('/tapiti-favicon.png'), type: 'image/png', sizes: '32x32' } },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#fff9fd' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru" className={`bg-background ${manrope.variable} ${nunito.variable}`}><body className="font-sans antialiased">{children}</body></html>
}
