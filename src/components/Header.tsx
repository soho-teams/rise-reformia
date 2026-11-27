import Image from 'next/image'
import Link from 'next/link'

import { getMessages, type Locale } from '@/i18n'
import logoGelap from '../../docs/brand/logo/rise-logo-horizontal-on-dark.svg'
import logo from '../../docs/brand/logo/rise-logo-horizontal.svg'
import { rute } from '@/situs/rute'
import { NavUtama } from './NavUtama'
import { PemantauGulir } from './PemantauGulir'
import { PemilihBahasa } from './PemilihBahasa'

/**
 * Header situs. Di puncak halaman berlatar navy; setelah digulir menjadi bar putih yang lebih
 * pendek (PemantauGulir mengisi data-digulir). Kedua logo dirender, CSS memilih yang terlihat.
 */
export function Header({ locale }: { locale: Locale }) {
  const t = getMessages(locale).layout
  const r = rute(locale)
  return (
    <header className="header">
      <PemantauGulir />
      <div className="wadah header__isi">
        <Link href={r.beranda} aria-label={t.logoLabel} className="header__logo">
          <Image src={logoGelap} alt="" height={30} priority className="header__logo-gelap" />
          <Image src={logo} alt="" height={30} priority className="header__logo-terang" />
        </Link>
        <NavUtama locale={locale} />
        <div className="header__kanan">
          <PemilihBahasa locale={locale} />
          <Link href={r.kontak} className="tombol header__cta">
            {t.ctaHeader}
          </Link>
        </div>
      </div>
    </header>
  )
}
