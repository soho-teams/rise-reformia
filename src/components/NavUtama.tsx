'use client'

import { ArrowRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { getMessagesUmum, type Locale } from '@/i18n/klien'
import { SLUG_LAYANAN } from '@/layanan'
import { rute } from '@/situs/rute'
import { IKON_LAYANAN } from './ikonLayanan'
import { PemilihBahasa } from './PemilihBahasa'

/**
 * Navigasi utama. Di layar lebar Layanan berupa dropdown berikon; di ponsel seluruh menu
 * dilipat di balik tombol Menu, daftar Layanan selalu terbuka, dan pemilih bahasa serta
 * CTA ikut di dalam panel.
 */
export function NavUtama({ locale }: { locale: Locale }) {
  const t = getMessagesUmum(locale).layout
  const r = rute(locale)
  const pathname = usePathname()
  const [menuTerbuka, setMenuTerbuka] = useState(false)
  const [layananTerbuka, setLayananTerbuka] = useState(false)
  const wadah = useRef<HTMLDivElement>(null)
  const tombolMenu = useRef<HTMLButtonElement>(null)
  const tombolLayanan = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuTerbuka && !layananTerbuka) return
    const tekanTombol = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      // Escape menutup lapisan paling dalam dulu, lalu fokus kembali ke tombol pembukanya.
      if (layananTerbuka) {
        setLayananTerbuka(false)
        tombolLayanan.current?.focus()
      } else {
        setMenuTerbuka(false)
        tombolMenu.current?.focus()
      }
    }
    const klikDiLuar = (e: PointerEvent) => {
      if (!wadah.current?.contains(e.target as Node)) {
        setLayananTerbuka(false)
        setMenuTerbuka(false)
      }
    }
    document.addEventListener('keydown', tekanTombol)
    document.addEventListener('pointerdown', klikDiLuar)
    return () => {
      document.removeEventListener('keydown', tekanTombol)
      document.removeEventListener('pointerdown', klikDiLuar)
    }
  }, [menuTerbuka, layananTerbuka])

  const tutupSetelahPindah = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) {
      setMenuTerbuka(false)
      setLayananTerbuka(false)
    }
  }

  const halamanIni = (href: string) => (pathname === href ? 'page' : undefined)
  const diLayanan = SLUG_LAYANAN.some((slug) => pathname === r.layananDetail(slug))
  const tautan = [
    { href: r.insight, label: t.nav.insight, aktif: pathname === r.insight || pathname.startsWith(`${r.insight}/`) },
    { href: r.tentangKami, label: t.nav.tentangKami, aktif: pathname === r.tentangKami },
    { href: r.kontak, label: t.nav.kontak, aktif: pathname === r.kontak },
  ]

  return (
    <div ref={wadah} className="nav-utama">
      <button
        ref={tombolMenu}
        type="button"
        className="nav-utama__toggle"
        aria-expanded={menuTerbuka}
        aria-controls="menu-utama"
        aria-label={t.menu}
        onClick={() => setMenuTerbuka(!menuTerbuka)}
      >
        {/* Tiga garis hamburger; berubah menjadi tanda silang saat aria-expanded="true" (lihat CSS). */}
        <span aria-hidden="true" className="nav-utama__ikon">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div id="menu-utama" className="nav-utama__menu" data-terbuka={menuTerbuka} onClick={tutupSetelahPindah}>
        <nav aria-label={t.navLabel}>
          <ul className="nav-utama__daftar">
            <li>
              <Link href={r.beranda} aria-current={halamanIni(r.beranda)} className="nav-utama__tautan">
                {t.nav.beranda}
              </Link>
            </li>
            <li
              className="nav-utama__grup"
              onBlur={(e) => {
                // Dropdown tertutup saat fokus keyboard keluar dari grup Layanan.
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setLayananTerbuka(false)
              }}
            >
              <button
                ref={tombolLayanan}
                type="button"
                className="nav-utama__tautan nav-utama__pemicu"
                data-aktif={diLayanan || undefined}
                aria-expanded={layananTerbuka}
                aria-controls="submenu-layanan"
                onClick={() => setLayananTerbuka(!layananTerbuka)}
              >
                {t.nav.layanan}
                <ChevronDown size={16} aria-hidden="true" className="nav-utama__chevron" />
              </button>
              <span id="label-layanan" className="nav-utama__label-grup">
                {t.nav.layanan}
              </span>
              <div id="submenu-layanan" className="nav-utama__sub" data-terbuka={layananTerbuka}>
                <p aria-hidden="true" className="nav-utama__sub-judul">
                  {t.dropdownLayanan.judul}
                </p>
                <ul aria-labelledby="label-layanan">
                  {SLUG_LAYANAN.map((slug) => {
                    const Ikon = IKON_LAYANAN[slug]
                    const href = r.layananDetail(slug)
                    return (
                      <li key={slug}>
                        <Link href={href} aria-current={halamanIni(href)} className="nav-utama__subtautan">
                          <span aria-hidden="true" className="nav-utama__sub-ikon">
                            <Ikon size={20} />
                          </span>
                          <span className="nav-utama__sub-teks">
                            <span className="nav-utama__sub-nama">{getMessagesUmum(locale).layanan[slug]}</span>
                            <span className="nav-utama__sub-deskripsi">{t.dropdownLayanan.deskripsi[slug]}</span>
                          </span>
                          <ArrowRight size={16} aria-hidden="true" className="nav-utama__sub-panah" />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </li>
            {tautan.map(({ href, label, aktif }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  data-aktif={aktif || undefined}
                  className="nav-utama__tautan"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Hanya di ponsel: di layar lebar pemilih bahasa dan CTA ada di kanan header. */}
        <div className="nav-utama__ponsel">
          <PemilihBahasa locale={locale} />
          <Link href={r.kontak} className="tombol tombol--besar nav-utama__cta">
            {t.ctaHeader}
          </Link>
        </div>
      </div>
    </div>
  )
}
