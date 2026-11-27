import { rute } from '@/situs/rute'
import { Tombol } from '@/components/Tombol'
import { getMessages, type Locale } from '@/i18n'

export function TidakDitemukan({ locale }: { locale: Locale }) {
  const t = getMessages(locale).halaman404
  const r = rute(locale)
  return (
    <div className="wadah halaman-404">
      <h1 className="judul-1">{t.judul}</h1>
      <p>{t.isi}</p>
      <Tombol href={r.beranda}>{t.beranda}</Tombol>
      <div className="halaman-404__tautan">
        <Tombol href={r.layanan} varian="teks">
          {t.layanan}
        </Tombol>
        <Tombol href={r.kontak} varian="teks">
          {t.kontak}
        </Tombol>
      </div>
    </div>
  )
}
