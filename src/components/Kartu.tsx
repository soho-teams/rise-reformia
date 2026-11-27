import Image from 'next/image'
import Link from 'next/link'

type Gambar = { src: string; alt: string }
export type UkuranKartuInsight = 'utama' | 'biasa'

/** Kartu Insight di daftar dan di halaman Layanan. Judul menjadi tautan ke Insight. */
export function KartuInsight({
  judul,
  ringkasan,
  kategori,
  meta,
  href,
  sampul,
  ukuran = 'biasa',
}: {
  ukuran?: UkuranKartuInsight
  judul: string
  ringkasan: string
  kategori: string
  meta: string
  href: string
  sampul?: Gambar
}) {
  const Judul = ukuran === 'utama' ? 'h2' : 'h3'
  return (
    <article className={`kartu-insight kartu-insight--${ukuran}`}>
      {sampul && (
        <div className="kartu-insight__sampul">
          <Image
            src={sampul.src}
            alt={sampul.alt}
            fill
            sizes={ukuran === 'utama' ? '(min-width: 960px) 600px, 100vw' : '(min-width: 960px) 360px, 100vw'}
          />
        </div>
      )}
      <div className="kartu-insight__teks">
        <span className="kartu-insight__kategori">{kategori}</span>
        {/* Kartu utama membuka daftar, jadi judulnya H2; kartu lain berada di bawahnya. */}
        <Judul className="kartu-insight__judul">
          <Link href={href}>{judul}</Link>
        </Judul>
        <p className="kartu-insight__ringkasan">{ringkasan}</p>
        <p className="kartu-insight__meta">{meta}</p>
      </div>
    </article>
  )
}

/** Profil singkat Konsultan di halaman Tentang Kami. */
export function KartuKonsultan({ nama, jabatan, foto }: { nama: string; jabatan: string; foto?: Gambar }) {
  return (
    <li className="kartu-konsultan">
      <div className="kartu-konsultan__foto">{foto && <Image src={foto.src} alt={foto.alt} fill sizes="(min-width: 960px) 280px, 100vw" />}</div>
      <p className="kartu-konsultan__nama">{nama}</p>
      <p className="kartu-konsultan__jabatan">{jabatan}</p>
    </li>
  )
}
