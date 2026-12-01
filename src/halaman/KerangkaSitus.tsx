import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'

import { EfekMuncul } from '@/components/animasi/EfekMuncul'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { TombolKeAtas } from '@/components/TombolKeAtas'
import { TombolWhatsapp } from '@/components/TombolWhatsapp'
import { getMessages, LOCALE_OG, type Locale } from '@/i18n'
import { gambarOgBawaan } from '@/situs/metadata'
import { situsTerindeks, URL_SITUS } from '@/situs/url'
import './styles.css'

// Font di-host sendiri saat build; nama variabelnya dipakai token --font-heading dan --font-body.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
})
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

/** Metadata bawaan semua halaman publik satu bahasa; setiap halaman menimpanya lewat metadataHalaman(). */
export function metadataSitus(locale: Locale): Metadata {
  const t = getMessages(locale)
  const og = gambarOgBawaan(locale)
  return {
    metadataBase: new URL(URL_SITUS),
    title: t.site.title,
    description: t.site.description,
    openGraph: { siteName: t.site.name, locale: LOCALE_OG[locale], type: 'website', images: [og] },
    twitter: { card: 'summary_large_image', images: [og] },
    robots: situsTerindeks() ? undefined : { index: false, follow: false },
  }
}

/**
 * Root layout situs publik, dipakai oleh dua root layout: `(id)` dan `(en)`. Keduanya terpisah
 * supaya `<html lang>` benar sejak HTML pertama tanpa membaca URL saat request.
 */
export function KerangkaSitus({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = getMessages(locale)
  return (
    <html lang={locale} className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <a href="#konten" className="lompat">
          {t.layout.lompat}
        </a>
        <Header locale={locale} />
        <main id="konten" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <TombolWhatsapp locale={locale} />
        <TombolKeAtas locale={locale} />
        <EfekMuncul />
      </body>
    </html>
  )
}
