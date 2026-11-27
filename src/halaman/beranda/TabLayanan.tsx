'use client'

import { ArrowRight, Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'

import { IKON_LAYANAN } from '@/components/ikonLayanan'
import type { SlugLayanan } from '@/layanan'

export type ItemTabLayanan = {
  slug: SlugLayanan
  nama: string
  tagline: string
  deskripsi: string
  lingkup: string[]
  href: string
  foto: { src: string; alt: string }
}

type Props = {
  items: ItemTabLayanan[]
  label: { daftar: string; lingkup: string; lihatDetail: string }
}

/**
 * Pilihan Layanan di Beranda: daftar tab di kiri, panel berfoto di kanan (pola tab WAI-ARIA,
 * panah atas/bawah, Home, End). Semua panel ada di HTML; yang tidak terpilih memakai `hidden`.
 */
export function TabLayanan({ items, label }: Props) {
  const [aktif, setAktif] = useState(0)
  const tab = useRef<(HTMLButtonElement | null)[]>([])

  const pilih = (i: number) => {
    const n = (i + items.length) % items.length
    setAktif(n)
    tab.current[n]?.focus()
  }

  const tekan = (e: React.KeyboardEvent, i: number) => {
    const arah: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 }
    if (!(e.key in arah)) return
    e.preventDefault()
    pilih(arah[e.key])
  }

  return (
    <div className="tab-layanan">
      <div role="tablist" aria-label={label.daftar} aria-orientation="vertical" className="tab-layanan__daftar">
        {items.map((item, i) => {
          const terpilih = i === aktif
          return (
            <button
              key={item.slug}
              ref={(el) => {
                tab.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${item.slug}`}
              aria-selected={terpilih}
              aria-controls={`panel-${item.slug}`}
              tabIndex={terpilih ? 0 : -1}
              className="tab-layanan__tab"
              onClick={() => setAktif(i)}
              onKeyDown={(e) => tekan(e, i)}
            >
              <span aria-hidden="true" className="tab-layanan__nomor">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="tab-layanan__nama">{item.nama}</span>
              {terpilih ? <ArrowRight size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
            </button>
          )
        })}
      </div>

      {items.map((item, i) => {
        const Ikon = IKON_LAYANAN[item.slug]
        return (
          <div
            key={item.slug}
            role="tabpanel"
            id={`panel-${item.slug}`}
            aria-labelledby={`tab-${item.slug}`}
            hidden={i !== aktif}
            className="tab-layanan__panel"
          >
            <Image
              src={item.foto.src}
              alt={item.foto.alt}
              fill
              sizes="(min-width: 1100px) 830px, 100vw"
              className="tab-layanan__foto"
            />
            <div className="tab-layanan__isi">
              <span className="tab-layanan__label">
                <Ikon size={16} aria-hidden="true" />
                {item.nama}
              </span>
              <h3 className="tab-layanan__tagline">{item.tagline}</h3>
              <p className="tab-layanan__deskripsi">{item.deskripsi}</p>
              <ul aria-label={label.lingkup} className="tab-layanan__lingkup">
                {item.lingkup.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <Link href={item.href} className="tombol tombol--aksen tab-layanan__cta">
                {label.lihatDetail}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )
      })}
    </div>
  )
}
