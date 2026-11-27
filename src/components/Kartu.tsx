import Image from 'next/image'

type Gambar = { src: string; alt: string }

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
