import { ArrowRight, MessageSquareText } from 'lucide-react'
import Link from 'next/link'

import { getMessages, type Locale } from '@/i18n'
import { rute } from '@/situs/rute'

/** Kotak ajakan navy di kaki halaman Insight (daftar, kosong, dan detail). */
export function AjakanInsight({ locale }: { locale: Locale }) {
  const t = getMessages(locale).insight.ajakan
  return (
    <section aria-labelledby="judul-ajakan-insight" className="wadah ajakan-insight">
      <div className="ajakan-insight__kotak">
        <span aria-hidden="true" className="ajakan-insight__ikon">
          <MessageSquareText size={28} />
        </span>
        <div className="ajakan-insight__teks">
          <h2 id="judul-ajakan-insight">{t.judul}</h2>
          <p>{t.isi}</p>
        </div>
        <Link href={rute(locale).kontak} className="tombol tombol--aksen tombol--besar">
          {t.tombol}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
