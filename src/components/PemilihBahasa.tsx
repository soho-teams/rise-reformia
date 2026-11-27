'use client'

import { usePathname } from 'next/navigation'
import { useId } from 'react'

import { getMessagesUmum, LOCALES, type Locale } from '@/i18n/klien'
import { padanan } from '@/situs/rute'

/**
 * Tombol bahasa ID/EN. Setiap tautan menuju halaman padanannya; tanpa deteksi otomatis dan tanpa
 * cookie (SOH-352). Tautan biasa, bukan next/link, karena tiap bahasa punya root layout sendiri.
 */
export function PemilihBahasa({ locale, className = '' }: { locale: Locale; className?: string }) {
  const t = getMessagesUmum(locale).layout.bahasa
  const pathname = usePathname()
  return (
    <nav aria-label={t.label} className={`pemilih-bahasa ${className}`}>
      <ul>
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={padanan(pathname, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? 'true' : undefined}
              aria-label={`${l.toUpperCase()}, ${t.nama[l]}`}
              className="pemilih-bahasa__tautan"
            >
              <Bendera locale={l} />
              <span aria-hidden="true">{l.toUpperCase()}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Bendera({ locale }: { locale: Locale }) {
  // ID dari useId memuat karakter yang tidak sah di url(#...).
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  if (locale === 'id') {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true" className="pemilih-bahasa__bendera">
        <rect width="18" height="9" fill="#CE1126" />
        <rect y="9" width="18" height="9" fill="#FFFFFF" />
      </svg>
    )
  }
  // Union Jack, dipotong persegi di tengah supaya muat dalam lingkaran.
  return (
    <svg viewBox="15 0 30 30" aria-hidden="true" className="pemilih-bahasa__bendera">
      <clipPath id={`${id}t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}t)`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}
