import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { getMessages, LOCALES, type Locale } from '@/i18n'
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
const entri = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
  url: urlAbsolut(path),
  lastModified,
  alternates: {
    languages: Object.fromEntries(Object.entries(alternatifBahasa(path)).map(([l, p]) => [l, urlAbsolut(p)])),
  },
})

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'insight',
    overrideAccess: false,
    pagination: false,
    depth: 0,
    select: { slug: true, updatedAt: true },
    sort: '-tanggalTerbit',
  })
  return LOCALES.flatMap((locale) => [
    ...halamanStatis(locale).map((path) => entri(path)),
    ...docs.flatMap(({ slug, updatedAt }) => (slug ? [entri(rute(locale).insightDetail(slug), updatedAt)] : [])),
  ])
}
