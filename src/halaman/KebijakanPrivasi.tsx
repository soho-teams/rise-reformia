import { JsonLd } from '@/components/JsonLd'
import { Prosa } from '@/components/Prosa'
import { TeksInline } from '@/components/TeksInline'
import { getMessages, type Locale } from '@/i18n'
import { jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { rute } from '@/situs/rute'

export function metadataKebijakanPrivasi(locale: Locale) {
  const t = getMessages(locale).kebijakanPrivasi
  return {
    ...metadataHalaman({ ...t.meta, path: rute(locale).kebijakanPrivasi }),
    // Selama masih draf, halaman ini tidak boleh terindeks walaupun situsnya produksi.
    ...(t.draf ? { robots: { index: false, follow: true } } : {}),
  }
}

export function KebijakanPrivasi({ locale }: { locale: Locale }) {
  const pesan = getMessages(locale)
  const t = pesan.kebijakanPrivasi
  const r = rute(locale)
  return (
    <article className="wadah halaman-teks">
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: t.judul, path: r.kebijakanPrivasi },
        ])}
      />
      {t.catatanBahasa && (
        <p role="note" className="halaman-teks__catatan-bahasa">
          {t.catatanBahasa}
        </p>
      )}
      {t.draf && (
        <p role="note" className="halaman-teks__draf">
          {t.draf}
        </p>
      )}
      <header className="halaman-teks__kepala">
        <h1 className="judul-1">{t.judul}</h1>
        <dl className="halaman-teks__info">
          {t.info.map(({ label, isi }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <TeksInline teks={isi} />
              </dd>
            </div>
          ))}
        </dl>
      </header>
      <Prosa>
        {t.blok.map((b, i) => {
          if (b.jenis === 'h2') return <h2 key={i}>{b.teks}</h2>
          if (b.jenis === 'p')
            return (
              <p key={i}>
                <TeksInline teks={b.teks} />
              </p>
            )
          const Daftar = b.jenis
          return (
            <Daftar key={i}>
              {b.butir.map((butir) => (
                <li key={butir}>
                  <TeksInline teks={butir} />
                </li>
              ))}
            </Daftar>
          )
        })}
      </Prosa>
    </article>
  )
}
