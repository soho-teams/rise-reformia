import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

import { AjakanInsight } from '@/components/insight/AjakanInsight'
import { KartuInsight } from '@/components/insight/KartuInsight'
import { TombolBagikan } from '@/components/insight/TombolBagikan'
import { JsonLd } from '@/components/JsonLd'
import { Prosa } from '@/components/Prosa'
import { getMessages, LOCALES, type Locale } from '@/i18n'
import { insightMenurutSlug, insightTerkait, padananSlugInsight } from '@/insight/data'
import { barisMeta, gambar, namaKategori, tanggalTerbit, waktuBaca } from '@/insight/tampilan'
import { slugLayananValid } from '@/layanan'
import { jsonLdArtikel, jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { rute } from '@/situs/rute'
import { urlAbsolut } from '@/situs/url'

export type PropsDetailInsight = { params: Promise<{ slug: string }> }

function potongJudul(judul: string, locale: Locale) {
  const maks = 60 - getMessages(locale).insight.metaDetail('').length
  return judul.length > maks ? `${judul.slice(0, maks - 1).trimEnd()}…` : judul
}

const deskripsiSeo = (insight: { seo?: { deskripsi?: string | null } | null; ringkasan: string }) =>
  insight.seo?.deskripsi || insight.ringkasan

export async function metadataDetailInsight(locale: Locale, { params }: PropsDetailInsight): Promise<Metadata> {
  const t = getMessages(locale)
  const { slug } = await params
  const { insight, slug: slugBahasa } = await insightMenurutSlug(locale, slug)
  if (!insight) return {}
  const og = gambar(insight.sampul, 'og')
  return metadataHalaman({
    // Judul SEO dari Editor dipakai utuh. Tanpa itu, pola copy "{Judul} | Insight RISE"
    // dengan judul dipotong agar total maksimal 60 karakter.
    title: insight.seo?.judul || t.insight.metaDetail(potongJudul(insight.judul, locale)),
    description: deskripsiSeo(insight),
    path: rute(locale).insightDetail(slug),
    tipe: 'article',
    gambar: og && { url: og.src, width: og.width, height: og.height, alt: og.alt },
    // hreflang hanya ke bahasa yang benar-benar punya versi Insight ini, dengan slug bahasanya.
    bahasaLain: Object.fromEntries(
      LOCALES.filter((l) => l !== locale).map((l) => [l, slugBahasa[l] ? rute(l).insightDetail(slugBahasa[l]) : null]),
    ),
  })
}

/** Detail Insight redesign (docs/rise-reformia.pen, SOH-355). */
export async function DetailInsight({ locale, params }: PropsDetailInsight & { locale: Locale }) {
  const t = getMessages(locale)
  const r = rute(locale)
  const { slug } = await params
  const { insight, pratinjau } = await insightMenurutSlug(locale, slug)
  if (!insight) {
    // Slug milik bahasa lain (misalnya dari tombol bahasa): ke padanannya, atau ke daftar bila belum diterjemahkan.
    const padanan = await padananSlugInsight(locale, slug)
    if (padanan) redirect(r.insightDetail(padanan))
    if (padanan === null) redirect(r.insight)
    notFound()
  }

  const sampul = gambar(insight.sampul, 'sampul')
  const kategori = typeof insight.kategori === 'object' ? insight.kategori : null
  const terkait = kategori ? await insightTerkait(locale, kategori.id, insight.id) : []
  const ajakan = {
    judul: insight.ajakan?.judul || t.insight.ajakanArtikel.judul,
    isi: insight.ajakan?.isi || t.insight.ajakanArtikel.isi,
  }
  const referensi = insight.referensi?.split('\n').map((b) => b.trim()).filter(Boolean) ?? []

  return (
    <>
      <JsonLd
        data={jsonLdArtikel({
          judul: insight.judul,
          deskripsi: deskripsiSeo(insight),
          path: r.insightDetail(slug),
          gambar: sampul?.src,
          terbit: insight.tanggalTerbit,
          diubah: insight.updatedAt,
          locale,
        })}
      />
      <JsonLd
        data={jsonLdRemah([
          { nama: t.layout.nav.beranda, path: r.beranda },
          { nama: t.insight.judul, path: r.insight },
          { nama: insight.judul, path: r.insightDetail(slug) },
        ])}
      />
      {pratinjau && (
        <p role="status" className="detail-insight__pratinjau">
          {t.insight.pratinjau} {/* Route handler, bukan halaman: navigasi penuh agar cookie pratinjau dihapus sebelum render. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/next/keluar-pratinjau">{t.insight.keluarPratinjau}</a>
        </p>
      )}

      <article>
        <header className="hero-artikel">
          <div className="wadah hero-artikel__isi">
            <nav aria-label={t.halamanLayananUmum.lokasiHalaman} className="remah-terang">
              <Link href={r.beranda}>{t.layout.nav.beranda}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href={r.insight}>{t.insight.judul}</Link>
              {kategori && slugLayananValid(kategori.slug) && (
                <>
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link href={r.insightKategori(kategori.slug)} className="remah-terang__aksen">
                    {namaKategori(kategori, locale)}
                  </Link>
                </>
              )}
            </nav>
            <h1 className="hero-artikel__judul">{insight.judul}</h1>
            <p className="meta-penulis meta-penulis--terang">
              <span aria-hidden="true" className="meta-penulis__avatar">
                R
              </span>
              <span className="meta-penulis__nama">
                {barisMeta(locale, tanggalTerbit(insight.tanggalTerbit, locale), t.insight.waktuBaca(waktuBaca(insight.isi)))}
              </span>
            </p>
          </div>
        </header>

        {sampul && (
          <div className="sampul-artikel">
            <figure className="wadah">
              <Image
                src={sampul.src}
                alt={sampul.alt}
                width={sampul.width}
                height={sampul.height}
                sizes="(min-width: 1440px) 1280px, 100vw"
                priority
              />
            </figure>
          </div>
        )}

        <div className="wadah badan-artikel">
          <aside className="badan-artikel__bagikan">
            <TombolBagikan url={urlAbsolut(r.insightDetail(slug))} judul={insight.judul} locale={locale} />
          </aside>
          <div className="badan-artikel__isi">
            <Prosa>
              <RichText data={insight.isi} disableContainer />
            </Prosa>
            {referensi.length > 0 && (
              <section aria-labelledby="judul-referensi" className="referensi-artikel">
                <BookOpen size={20} aria-hidden="true" />
                <div>
                  <h2 id="judul-referensi">{t.insight.referensi}</h2>
                  {referensi.map((ref) => (
                    <p key={ref}>{ref}</p>
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside className="badan-artikel__samping">
            <div className="kartu-ajakan-artikel">
              <p className="kartu-ajakan-artikel__judul">{ajakan.judul}</p>
              <p>{ajakan.isi}</p>
              <Link
                href={kategori && slugLayananValid(kategori.slug) ? r.kontakLayanan(kategori.slug) : r.kontak}
                className="tombol tombol--aksen"
              >
                {t.insight.ajakanArtikel.tombol}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {terkait.length > 0 && (
        <section aria-labelledby="judul-terkait" className="bagian--abu">
          <div className="wadah artikel-terkait">
            <h2 id="judul-terkait">{t.insight.terkait}</h2>
            <div className="grid-insight">
              {terkait.map((doc) => (
                <KartuInsight key={doc.id} insight={doc} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AjakanInsight locale={locale} />
    </>
  )
}
