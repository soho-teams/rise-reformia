import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload, type Where } from 'payload'

import { LOCALES, type Locale } from '@/i18n/locale'
import type { SlugLayanan } from '@/layanan'

export const INSIGHT_PER_HALAMAN = 9

/**
 * Semua kueri publik membaca satu bahasa tanpa fallback: Insight yang belum diterjemahkan tidak
 * boleh tampil di situs Inggris dengan teks Indonesia. Judul wajib untuk setiap versi yang ada,
 * jadi "judul terisi" berarti "punya versi bahasa ini".
 */
const bacaan = (locale: Locale) => ({ locale, fallbackLocale: false as const, overrideAccess: false })
const adaVersi: Where = { judul: { exists: true } }

const gabung = (...syarat: (Where | undefined | false)[]): Where => ({ and: syarat.filter((s): s is Where => Boolean(s)) })

/** Insight pilihan untuk kepala daftar: yang ditandai Pilihan paling baru, atau Insight terbaru bila tidak ada. */
export async function insightPilihan(locale: Locale) {
  const payload = await getPayload({ config })
  for (const syarat of [{ pilihan: { equals: true } }, undefined]) {
    const { docs } = await payload.find({
      collection: 'insight',
      ...bacaan(locale),
      where: gabung(adaVersi, syarat),
      sort: '-tanggalTerbit',
      limit: 1,
      depth: 1,
    })
    if (docs[0]) return docs[0]
  }
  return undefined
}

/**
 * Insight terbit dalam satu bahasa, terbaru dulu, opsional disaring per Kategori Insight (slug
 * Layanan). `kecuali` mengeluarkan satu Insight, misalnya yang sudah tampil sebagai pilihan.
 */
export async function daftarInsightTerbit(
  locale: Locale,
  { halaman, kategori, kecuali }: { halaman: number; kategori?: SlugLayanan; kecuali?: number },
) {
  const payload = await getPayload({ config })
  return payload.find({
    collection: 'insight',
    ...bacaan(locale),
    where: gabung(adaVersi, kategori && { 'kategori.slug': { equals: kategori } }, kecuali !== undefined && { id: { not_equals: kecuali } }),
    sort: '-tanggalTerbit',
    limit: INSIGHT_PER_HALAMAN,
    page: halaman,
    depth: 1,
  })
}

/** Maksimal tiga Insight terbit lain dengan Kategori Insight yang sama, untuk bagian Artikel terkait. */
export async function insightTerkait(locale: Locale, kategori: number, kecuali: number) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'insight',
    ...bacaan(locale),
    where: gabung(adaVersi, { kategori: { equals: kategori } }, { id: { not_equals: kecuali } }),
    sort: '-tanggalTerbit',
    limit: 3,
    depth: 1,
  })
  return docs
}

type PerBahasa = Partial<Record<Locale, string | null>> | null

/** Dari dokumen yang dibaca dengan locale 'all': slug tiap bahasa yang punya versi (judul terisi). */
function petaSlug(doc: { slug?: unknown; judul?: unknown }): Partial<Record<Locale, string>> {
  const slug = doc.slug as PerBahasa
  const judul = doc.judul as PerBahasa
  return Object.fromEntries(LOCALES.flatMap((l) => (judul?.[l] && slug?.[l] ? [[l, slug[l]]] : [])))
}

/** Slug satu Insight di setiap bahasa; bahasa tanpa versi tidak ada di hasil. */
async function slugPerBahasa(id: number) {
  const payload = await getPayload({ config })
  return petaSlug(await payload.findByID({ collection: 'insight', id, locale: 'all', depth: 0, select: { slug: true, judul: true } }))
}

/**
 * Satu Insight menurut slug dalam bahasa `locale`, beserta slug versi bahasa lainnya. Dalam mode
 * pratinjau (diaktifkan lewat /next/pratinjau) versi draf terbaru ikut terbaca, tetapi hanya selama
 * sesi CMS masih aktif: akses dicek dengan pengguna yang login, bukan dengan cookie pratinjau saja.
 */
export async function insightMenurutSlug(locale: Locale, slug: string) {
  const payload = await getPayload({ config })
  const user = (await draftMode()).isEnabled ? (await payload.auth({ headers: await headers() })).user : null
  const pratinjau = Boolean(user)
  const { docs } = await payload.find({
    collection: 'insight',
    ...bacaan(locale),
    where: { slug: { equals: slug } },
    draft: pratinjau,
    user,
    limit: 1,
    // 2 agar Versi ponsel gambar di dalam isi ikut terbaca (lihat IsiInsight).
    depth: 2,
  })
  const insight = docs[0]
  return { insight, pratinjau, slug: insight ? await slugPerBahasa(insight.id) : {} }
}

/**
 * Untuk slug yang bukan milik bahasa `locale` (misalnya setelah tombol bahasa dipakai di halaman
 * Insight): slug padanannya di `locale`, `null` bila Insight itu belum punya versi `locale`, atau
 * `undefined` bila slug tidak dikenal sama sekali.
 */
export async function padananSlugInsight(locale: Locale, slug: string): Promise<string | null | undefined> {
  const payload = await getPayload({ config })
  for (const lain of LOCALES.filter((l) => l !== locale)) {
    const { docs } = await payload.find({
      collection: 'insight',
      ...bacaan(lain),
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      select: {},
    })
    if (docs[0]) return (await slugPerBahasa(docs[0].id))[locale] ?? null
  }
  return undefined
}

/** Semua Insight terbit dengan slug per bahasa, untuk sitemap. */
export async function semuaInsightTerbit() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'insight',
    locale: 'all',
    overrideAccess: false,
    pagination: false,
    depth: 0,
    select: { slug: true, judul: true, updatedAt: true },
    sort: '-tanggalTerbit',
  })
  return docs.map((d) => ({ slug: petaSlug(d), updatedAt: d.updatedAt }))
}
