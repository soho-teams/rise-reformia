import type { Metadata } from 'next'

import { defaultLocale, getMessages, LOCALE_OG, LOCALES, type Locale } from '@/i18n'
import { alternatifBahasa, localeDariPath } from './rute'

type Gambar = { url: string; width?: number; height?: number; alt?: string }

/** Gambar OG bermerek RISE (sumber: docs/brand/og-bawaan.html) untuk halaman tanpa gambar sendiri. */
export const gambarOgBawaan = (locale: Locale = defaultLocale): Gambar => ({
  url: '/brand/og-rise.png',
  width: 1200,
  height: 630,
  alt: getMessages(locale).site.altGambarOg,
})

/**
 * Metadata satu halaman publik: judul, deskripsi, URL kanonis, hreflang, Open Graph, dan Twitter Card.
 * Bahasa dibaca dari `path`. Tanpa `gambar`, halaman memakai gambarOgBawaan. Gambar ditulis eksplisit
 * karena objek openGraph halaman menggantikan milik layout seluruhnya, termasuk gambarnya.
 * `bahasaLain` menimpa padanan otomatis; isi `null` bila halaman ini tidak punya versi bahasa lain.
 */
export function metadataHalaman({
  title,
  description,
  path,
  gambar,
  tipe = 'website',
  bahasaLain,
}: {
  title: string
  description: string
  path: string
  gambar?: Gambar
  tipe?: 'website' | 'article'
  bahasaLain?: Partial<Record<Locale, string | null>>
}): Metadata {
  const locale = localeDariPath(path)
  const images = [gambar ?? gambarOgBawaan(locale)]
  const bahasa: Record<string, string> = {}
  const otomatis = alternatifBahasa(path)
  for (const l of LOCALES) {
    const p = l === locale ? path : bahasaLain?.[l] === undefined ? otomatis[l] : bahasaLain[l]
    if (p) bahasa[l] = p
  }
  if (bahasa[defaultLocale]) bahasa['x-default'] = bahasa[defaultLocale]
  return {
    title,
    description,
    alternates: { canonical: path, languages: Object.keys(bahasa).length > 1 ? bahasa : undefined },
    openGraph: {
      title,
      description,
      url: path,
      siteName: getMessages(locale).site.name,
      locale: LOCALE_OG[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale && bahasa[l]).map((l) => LOCALE_OG[l]),
      type: tipe,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
