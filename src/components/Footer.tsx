import Image from 'next/image'
import Link from 'next/link'

import { getMessages, type Locale } from '@/i18n'
import { SLUG_LAYANAN } from '@/layanan'
import logo from '../../docs/brand/logo/rise-logo-horizontal-on-dark.svg'
import { pengaturanSitusHalaman } from '@/situs/pengaturan'
import { rute } from '@/situs/rute'
import { hrefTelepon } from '@/situs/telepon'

/** Footer empat kolom (Brand, Layanan, Kontak, Kantor); data kontak dari Pengaturan Situs. */
export async function Footer({ locale }: { locale: Locale }) {
  const t = getMessages(locale)
  const f = t.layout.footer
  const r = rute(locale)
  const kontak = await pengaturanSitusHalaman(locale)
  const alamat = kontak.alamat?.split('\n').map((baris) => baris.trim()).filter(Boolean) ?? []
  return (
    <footer className="footer">
      <div className="wadah footer__isi">
        <div className="footer__atas">
          <div className="footer__merek">
            <Image src={logo} alt={t.site.name} height={30} />
            <p className="footer__tagline">{f.tagline}</p>
            {f.deskripsi.map((p) => (
              <p key={p} className="footer__deskripsi">
                {p}
              </p>
            ))}
          </div>

          <nav aria-labelledby="footer-layanan" className="footer__grup">
            <h2 id="footer-layanan" className="footer__judul">
              {f.judulLayanan}
            </h2>
            <ul>
              {SLUG_LAYANAN.map((slug) => (
                <li key={slug}>
                  <Link href={r.layananDetail(slug)}>{t.layanan[slug]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__grup">
            <h2 className="footer__judul">{f.judulKontak}</h2>
            <ul>
              <li>
                <a href={`mailto:${kontak.emailKontak}`}>{kontak.emailKontak}</a>
              </li>
              <li>
                <a href={hrefTelepon(kontak.telepon)}>{kontak.telepon}</a>
              </li>
              {kontak.jamLayanan && <li className="footer__teks">{kontak.jamLayanan}</li>}
            </ul>
            {kontak.mediaSosial && kontak.mediaSosial.length > 0 && (
              <ul aria-label={f.mediaSosial} className="footer__sosmed">
                {kontak.mediaSosial.map(({ id, nama, url }) => (
                  <li key={id ?? url}>
                    <a href={url} rel="noopener" target="_blank">
                      {nama}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {alamat.length > 0 && (
            <div className="footer__grup">
              <h2 className="footer__judul">{f.judulKantor}</h2>
              <address>
                {alamat.map((baris, i) => (
                  <span key={i}>{baris}</span>
                ))}
              </address>
            </div>
          )}
        </div>

        <div className="footer__legal">
          <span>{f.hakCipta(new Date().getFullYear())}</span>
          <Link href={r.kebijakanPrivasi}>{f.kebijakanPrivasi}</Link>
        </div>
      </div>
    </footer>
  )
}
