import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

/** Nomor yang ditampilkan: halaman pertama, terakhir, dan tetangga halaman aktif; celah menjadi elipsis. */
function nomorTampil(aktif: number, total: number): (number | '…')[] {
  const pilih = new Set([1, total, aktif - 1, aktif, aktif + 1].filter((n) => n >= 1 && n <= total))
  const urut = [...pilih].sort((a, b) => a - b)
  return urut.flatMap((n, i) => (i > 0 && n - urut[i - 1] > 1 ? (['…', n] as const) : ([n] as const)))
}

/** Navigasi halaman bernomor dengan tombol sebelumnya dan berikutnya. */
export function Paginasi({
  aktif,
  total,
  href,
  label,
}: {
  aktif: number
  total: number
  href: (halaman: number) => string
  label: { navigasi: string; sebelumnya: string; berikutnya: string; halamanKe: (n: number) => string }
}) {
  if (total <= 1) return null
  return (
    <nav aria-label={label.navigasi} className="paginasi">
      {aktif > 1 ? (
        <Link href={href(aktif - 1)} rel="prev" aria-label={label.sebelumnya} className="paginasi__butir">
          <ChevronLeft size={16} aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className="paginasi__butir" data-nonaktif>
          <ChevronLeft size={16} />
        </span>
      )}
      {nomorTampil(aktif, total).map((n, i) =>
        n === '…' ? (
          <span key={`celah-${i}`} aria-hidden="true" className="paginasi__celah">
            …
          </span>
        ) : (
          <Link
            key={n}
            href={href(n)}
            aria-label={label.halamanKe(n)}
            aria-current={n === aktif ? 'page' : undefined}
            className="paginasi__butir"
          >
            {n}
          </Link>
        ),
      )}
      {aktif < total ? (
        <Link href={href(aktif + 1)} rel="next" aria-label={label.berikutnya} className="paginasi__butir">
          <ChevronRight size={16} aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className="paginasi__butir" data-nonaktif>
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  )
}
