import { ArrowRight, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { getMessages, type Locale } from '@/i18n'
import { barisMeta, gambar, namaKategori, tanggalTerbit, waktuBaca } from '@/insight/tampilan'
import type { Insight } from '@/payload-types'
import { rute } from '@/situs/rute'

/** Kartu Insight di daftar dan di Artikel terkait: sampul, kategori, judul, lalu baris meta. */
export function KartuInsight({ insight, locale }: { insight: Insight; locale: Locale }) {
  const t = getMessages(locale).insight
  const sampul = gambar(insight.sampul, 'kartu')
  return (
    <article className="kartu-insight">
      <div className="kartu-insight__sampul">
        {sampul && <Image src={sampul.src} alt={sampul.alt} fill sizes="(min-width: 1100px) 400px, (min-width: 768px) 50vw, 100vw" />}
      </div>
      <p className="kartu-insight__kategori">{namaKategori(insight.kategori, locale)}</p>
      <h3 className="kartu-insight__judul">
        <Link href={rute(locale).insightDetail(insight.slug ?? '')}>{insight.judul}</Link>
      </h3>
      <p className="kartu-insight__meta">
        {barisMeta(locale, tanggalTerbit(insight.tanggalTerbit, locale), t.waktuBaca(waktuBaca(insight.isi)))}
      </p>
    </article>
  )
}

/** Kartu besar Artikel pilihan di kepala daftar Insight. */
export function KartuInsightPilihan({ insight, locale }: { insight: Insight; locale: Locale }) {
  const t = getMessages(locale).insight
  const sampul = gambar(insight.sampul, 'sampul')
  const href = rute(locale).insightDetail(insight.slug ?? '')
  return (
    <article className="kartu-pilihan">
      <div className="kartu-pilihan__sampul">
        {sampul && <Image src={sampul.src} alt={sampul.alt} fill priority sizes="(min-width: 1100px) 760px, 100vw" />}
      </div>
      <div className="kartu-pilihan__teks">
        <p className="kartu-pilihan__tanda">
          <span className="lencana-pilihan">
            <Star size={12} aria-hidden="true" />
            {t.labelPilihan}
          </span>
          <span className="kartu-pilihan__kategori">{namaKategori(insight.kategori, locale)}</span>
        </p>
        <h2 className="kartu-pilihan__judul">
          <Link href={href}>{insight.judul}</Link>
        </h2>
        <p className="kartu-pilihan__ringkasan">{insight.ringkasan}</p>
        <p className="meta-penulis">
          <span aria-hidden="true" className="meta-penulis__avatar">
            R
          </span>
          <span className="meta-penulis__nama">{t.penulis}</span>
          <span aria-hidden="true">·</span>
          <span>{t.waktuBaca(waktuBaca(insight.isi))}</span>
        </p>
        {/* Judul sudah menjadi tautan; tautan kedua ini disembunyikan dari pembaca layar agar tidak dobel. */}
        <Link href={href} className="tautan-panah tautan-panah--besar" aria-hidden="true" tabIndex={-1}>
          {t.bacaArtikel}
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
