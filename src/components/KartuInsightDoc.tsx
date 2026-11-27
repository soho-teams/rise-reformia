import { barisMeta, gambar, namaKategori, tanggalTerbit } from '@/insight/tampilan'
import type { Locale } from '@/i18n'
import type { Insight } from '@/payload-types'
import { rute } from '@/situs/rute'
import { KartuInsight, type UkuranKartuInsight } from './Kartu'

/** KartuInsight dari dokumen Insight Payload (depth 1), dipakai daftar, Beranda, dan halaman Layanan. */
export function KartuInsightDoc({
  insight,
  ukuran = 'biasa',
  locale,
}: {
  insight: Insight
  ukuran?: UkuranKartuInsight
  locale: Locale
}) {
  return (
    <KartuInsight
      ukuran={ukuran}
      judul={insight.judul}
      ringkasan={insight.ringkasan}
      kategori={namaKategori(insight.kategori, locale)}
      meta={barisMeta(locale, tanggalTerbit(insight.tanggalTerbit, locale))}
      href={rute(locale).insightDetail(insight.slug ?? '')}
      sampul={gambar(insight.sampul, ukuran === 'utama' ? 'sampul' : 'kartu')}
    />
  )
}
