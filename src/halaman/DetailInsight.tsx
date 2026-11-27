import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Prosa } from '@/components/Prosa'
import { Tombol } from '@/components/Tombol'
import { getMessages, type Locale } from '@/i18n'
import { insightMenurutSlug } from '@/insight/data'
import { barisMeta, gambar, namaKategori, tanggalTerbit, waktuBaca } from '@/insight/tampilan'
import { JsonLd } from '@/components/JsonLd'
import { jsonLdArtikel, jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { rute } from '@/situs/rute'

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
  const { insight } = await insightMenurutSlug(slug)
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
  })
}

export async function DetailInsight({ locale, params }: PropsDetailInsight & { locale: Locale }) {
  const t = getMessages(locale)
  const r = rute(locale)
  const { slug } = await params
  const { insight, pratinjau } = await insightMenurutSlug(slug)
  if (!insight) notFound()

  const sampul = gambar(insight.sampul, 'sampul')

  return (
    <article className="wadah detail-insight">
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
      <header className="detail-insight__kepala">
        <Link href={r.insight} className="detail-insight__kembali">
          {t.insight.kembali}
        </Link>
        <span className="detail-insight__kategori">{namaKategori(insight.kategori, locale)}</span>
        <h1 className="judul-2">{insight.judul}</h1>
        <p className="detail-insight__ringkasan">{insight.ringkasan}</p>
        <p className="detail-insight__meta">
          {barisMeta(locale, tanggalTerbit(insight.tanggalTerbit, locale), t.insight.waktuBaca(waktuBaca(insight.isi)))}
        </p>
      </header>

      {sampul && (
        <figure className="detail-insight__sampul">
          <Image src={sampul.src} alt={sampul.alt} width={sampul.width} height={sampul.height} sizes="(min-width: 1200px) 1072px, 100vw" priority />
        </figure>
      )}

      <Prosa>
        <RichText data={insight.isi} disableContainer />
      </Prosa>

      <aside className="detail-insight__cta">
        <p>{t.insight.ctaAkhir}</p>
        <Tombol href={r.kontak} varian="terang">
          {t.layout.cta}
        </Tombol>
      </aside>
    </article>
  )
}
