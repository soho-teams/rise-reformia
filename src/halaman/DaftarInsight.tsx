import Link from 'next/link'
import { notFound } from 'next/navigation'

import type { UkuranKartuInsight } from '@/components/Kartu'
import { KartuInsightDoc } from '@/components/KartuInsightDoc'
import { getMessages, type Locale } from '@/i18n'
import { daftarInsightTerbit } from '@/insight/data'
import { JsonLd } from '@/components/JsonLd'
import { SLUG_LAYANAN, slugLayananValid, type SlugLayanan } from '@/layanan'
import { jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { rute } from '@/situs/rute'

/** URL daftar yang bisa dibagikan: `?kategori=` untuk saringan, `?halaman=` untuk paginasi. */
function hrefDaftar(locale: Locale, kategori?: SlugLayanan, halaman = 1) {
  const awal = rute(locale).insight
  const q = new URLSearchParams()
  if (kategori) q.set('kategori', kategori)
  if (halaman > 1) q.set('halaman', String(halaman))
  const s = q.toString()
  return s ? `${awal}?${s}` : awal
}

export type PropsDaftarInsight = { searchParams: Promise<{ halaman?: string; kategori?: string }> }

async function bacaParameter(searchParams: PropsDaftarInsight['searchParams']) {
  const { halaman: h, kategori: k } = await searchParams
  const halaman = h === undefined ? 1 : Number(h)
  const kategori = k === undefined ? undefined : slugLayananValid(k) ? k : null
  return { halaman, kategori }
}

// Setiap saringan dan halaman paginasi kanonis ke URL-nya sendiri, karena isinya berbeda.
export async function metadataDaftarInsight(locale: Locale, { searchParams }: PropsDaftarInsight) {
  const { halaman, kategori } = await bacaParameter(searchParams)
  return metadataHalaman({
    ...getMessages(locale).insight.meta,
    path: hrefDaftar(locale, kategori ?? undefined, Number.isInteger(halaman) && halaman > 0 ? halaman : 1),
  })
}

export async function DaftarInsight({ locale, searchParams }: PropsDaftarInsight & { locale: Locale }) {
  const pesan = getMessages(locale)
  const t = pesan.insight
  const r = rute(locale)
  const { halaman, kategori: saringan } = await bacaParameter(searchParams)
  if (!Number.isInteger(halaman) || halaman < 1 || saringan === null) notFound()
  const kategori = saringan ?? undefined

  const hasil = await daftarInsightTerbit(halaman, kategori)
  if (halaman > 1 && hasil.docs.length === 0) notFound()

  // Di halaman pertama, Insight terbaru ditampilkan lebih besar dari yang lain.
  const [utama, ...lainnya] = halaman === 1 ? hasil.docs : [undefined, ...hasil.docs]
  const kartu = (insight: (typeof hasil.docs)[number], ukuran: UkuranKartuInsight) => (
    <KartuInsightDoc key={insight.id} insight={insight} ukuran={ukuran} locale={locale} />
  )

  return (
    <div className="wadah halaman-insight">
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: t.judul, path: r.insight },
        ])}
      />
      <header className="halaman-insight__kepala">
        <h1 className="judul-1">{t.judul}</h1>
        <p className="teks-redup">{t.subjudul}</p>
      </header>

      <nav aria-label={t.filterLabel} className="filter-kategori">
        <ul>
          {[undefined, ...SLUG_LAYANAN].map((slug) => (
            <li key={slug ?? 'semua'}>
              <Link href={hrefDaftar(locale, slug)} aria-current={slug === kategori ? 'page' : undefined}>
                {slug ? pesan.layanan[slug] : t.filterSemua}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {hasil.totalDocs === 0 ? (
        <p className="halaman-insight__kosong">{kategori ? t.kosongFilter : t.kosong}</p>
      ) : (
        <>
          {utama && kartu(utama, 'utama')}
          {lainnya.length > 0 && <div className="grid-insight">{lainnya.map((i) => i && kartu(i, 'biasa'))}</div>}
        </>
      )}

      {hasil.totalPages > 1 && (
        <nav aria-label={t.navigasiHalaman} className="paginasi">
          {hasil.hasPrevPage && (
            <Link href={hrefDaftar(locale, kategori, halaman - 1)} rel="prev">
              {t.sebelumnya}
            </Link>
          )}
          <span>{t.halamanKe(halaman, hasil.totalPages)}</span>
          {hasil.hasNextPage && (
            <Link href={hrefDaftar(locale, kategori, halaman + 1)} rel="next">
              {t.berikutnya}
            </Link>
          )}
        </nav>
      )}
    </div>
  )
}
