import type { MetadataRoute } from 'next'

import { getMessages, LOCALES, type Locale } from '@/i18n'
import { semuaInsightTerbit } from '@/insight/data'
import { SLUG_LAYANAN } from '@/layanan'
import { alternatifBahasa, rute } from '@/situs/rute'
import { urlAbsolut } from '@/situs/url'

// Dibuat per permintaan supaya Insight yang baru terbit langsung masuk tanpa deploy ulang.
export const dynamic = 'force-dynamic'

// Semua halaman statis publik per bahasa. Kebijakan Privasi baru masuk sitemap setelah teksnya tidak lagi draf.
const halamanStatis = (locale: Locale) => {
  const r = rute(locale)
  return [
    r.beranda,
    r.tentangKami,
    ...SLUG_LAYANAN.map(r.layananDetail),
    r.insight,
    r.kontak,
    ...(getMessages(locale).kebijakanPrivasi.draf ? [] : [r.kebijakanPrivasi]),
  ]
}

/** Entri sitemap dengan pasangan hreflang (xhtml:link) ke padanannya di bahasa lain. */
const entri = (
  path: string,
  bahasa: Partial<Record<Locale, string>>,
  lastModified?: string,
): MetadataRoute.Sitemap[number] => ({
  url: urlAbsolut(path),
  lastModified,
  alternates: {
    languages: Object.fromEntries(Object.entries(bahasa).map(([l, p]) => [l, urlAbsolut(p)])),
  },
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const insight = await semuaInsightTerbit()
  return LOCALES.flatMap((locale) => [
    ...halamanStatis(locale).map((path) => entri(path, alternatifBahasa(path))),
    // Insight hanya masuk sitemap bahasa yang punya versinya; hreflang memakai slug tiap bahasa.
    ...insight.flatMap(({ slug, updatedAt }) => {
      if (!slug[locale]) return []
      const bahasa = Object.fromEntries(
        LOCALES.flatMap((l) => (slug[l] ? [[l, rute(l).insightDetail(slug[l])]] : [])),
      ) as Partial<Record<Locale, string>>
      return [entri(rute(locale).insightDetail(slug[locale]), bahasa, updatedAt)]
    }),
  ])
}
