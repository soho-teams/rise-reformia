import { ArrowRight, ChevronRight, Clock3, House, NotebookPen } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AjakanInsight } from '@/components/insight/AjakanInsight'
import { KartuInsight, KartuInsightPilihan } from '@/components/insight/KartuInsight'
import { Paginasi } from '@/components/insight/Paginasi'
import { IKON_LAYANAN } from '@/components/ikonLayanan'
import { JsonLd } from '@/components/JsonLd'
import { getMessages, type Locale } from '@/i18n'
import { daftarInsightTerbit, insightPilihan } from '@/insight/data'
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
    path: hrefDaftar(
      locale,
      kategori ?? undefined,
      Number.isInteger(halaman) && halaman > 0 ? halaman : 1,
    ),
  })
}

/** Daftar Insight redesign (docs/rise-reformia.pen, SOH-355): pilihan, grid terbaru, dan paginasi. */
export async function DaftarInsight({
  locale,
  searchParams,
}: PropsDaftarInsight & { locale: Locale }) {
  const { halaman, kategori: saringan } = await bacaParameter(searchParams)
  if (!Number.isInteger(halaman) || halaman < 1 || saringan === null) notFound()
  const kategori = saringan ?? undefined
  const pesan = getMessages(locale)
  const t = pesan.insight
  const r = rute(locale)

  // Artikel pilihan hanya di kepala daftar tanpa saringan, dan tidak diulang di grid halaman mana pun.
  const pilihan = kategori ? undefined : await insightPilihan(locale)
  const hasil = await daftarInsightTerbit(locale, { halaman, kategori, kecuali: pilihan?.id })
  if (halaman > 1 && hasil.docs.length === 0) notFound()
  const kosongTotal = !pilihan && hasil.totalDocs === 0 && !kategori

  return (
    <>
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: t.judul, path: r.insight },
        ])}
      />
      <section className="hero-insight">
        <div className="wadah">
          <div className="hero-insight__kepala">
            <div>
              <nav aria-label={pesan.halamanLayananUmum.lokasiHalaman} className="remah-terang">
                <Link href={r.beranda}>{pesan.layout.nav.beranda}</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{t.judul}</span>
              </nav>
              <h1 className="hero-insight__judul">{t.judul}</h1>
            </div>
            <p className="hero-insight__subjudul">{t.subjudul}</p>
          </div>
          {!kosongTotal && (
            <nav aria-label={t.filterLabel} className="filter-kategori">
              <ul>
                {[undefined, ...SLUG_LAYANAN].map((slug) => (
                  <li key={slug ?? 'semua'}>
                    <Link
                      href={hrefDaftar(locale, slug)}
                      aria-current={slug === kategori ? 'page' : undefined}
                    >
                      {slug ? pesan.layanan[slug] : t.filterSemua}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>

      {kosongTotal ? (
        <>
          <section className="wadah insight-kosong">
            <div aria-hidden="true" className="insight-kosong__ilustrasi">
              <NotebookPen size={40} />
              <span>
                <Clock3 size={14} />
              </span>
            </div>
            <h2>{t.kosong.judul}</h2>
            <p>{t.kosong.isi}</p>
            <div className="insight-kosong__aksi">
              <Link href={r.layanan} className="tombol tombol--navy">
                {t.kosong.tombolLayanan}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href={r.beranda} className="tombol tombol--garis">
                <House size={16} aria-hidden="true" />
                {t.kosong.tombolBeranda}
              </Link>
            </div>
          </section>
          <section aria-labelledby="judul-topik" className="wadah insight-topik">
            <h2 id="judul-topik" className="insight-topik__judul">
              {t.kosong.topik}
            </h2>
            <ul>
              {SLUG_LAYANAN.map((slug) => {
                const Ikon = IKON_LAYANAN[slug]
                return (
                  <li key={slug}>
                    <span aria-hidden="true" className="insight-topik__ikon">
                      <Ikon size={20} />
                    </span>
                    <h3>{pesan.layanan[slug]}</h3>
                    <p>{pesan.layout.dropdownLayanan.deskripsi[slug]}</p>
                  </li>
                )
              })}
            </ul>
          </section>
        </>
      ) : (
        <>
          {pilihan && halaman === 1 && (
            <div className="wadah insight-pilihan">
              <KartuInsightPilihan insight={pilihan} locale={locale} />
            </div>
          )}
          {/* Bila satu-satunya Insight sudah tampil sebagai pilihan, grid terbaru tidak perlu muncul. */}
          {(hasil.docs.length > 0 || kategori) && (
            <section aria-labelledby="judul-terbaru" className="wadah insight-terbaru">
              <h2 id="judul-terbaru" className="insight-terbaru__judul">
                {kategori ? pesan.layanan[kategori] : t.artikelTerbaru}
              </h2>
              {hasil.docs.length > 0 ? (
                <div className="grid-insight" data-muncul-urut>
                  {hasil.docs.map((doc) => (
                    <KartuInsight key={doc.id} insight={doc} locale={locale} />
                  ))}
                </div>
              ) : (
                kategori && <p className="insight-terbaru__kosong">{t.kosongFilter}</p>
              )}
              <Paginasi
                aktif={halaman}
                total={hasil.totalPages}
                href={(n) => hrefDaftar(locale, kategori, n)}
                label={{
                  navigasi: t.navigasiHalaman,
                  sebelumnya: t.sebelumnya,
                  berikutnya: t.berikutnya,
                  halamanKe: t.halamanKe,
                }}
              />
            </section>
          )}
        </>
      )}

      <AjakanInsight locale={locale} />
    </>
  )
}
