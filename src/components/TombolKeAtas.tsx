'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

import { getMessagesUmum, type Locale } from '@/i18n/klien'

/**
 * Tombol kembali ke atas di pojok kanan bawah, muncul setelah halaman digulir cukup jauh.
 * Setelah dipakai, fokus keyboard pindah ke konten utama supaya tidak hilang bersama tombolnya.
 */
export function TombolKeAtas({ locale }: { locale: Locale }) {
  const [tampil, setTampil] = useState(false)

  useEffect(() => {
    let menunggu = false
    const periksa = () => {
      menunggu = false
      setTampil(window.scrollY > 600)
    }
    const saatGulir = () => {
      if (menunggu) return
      menunggu = true
      requestAnimationFrame(periksa)
    }
    periksa()
    window.addEventListener('scroll', saatGulir, { passive: true })
    return () => window.removeEventListener('scroll', saatGulir)
  }, [])

  const keAtas = () => {
    const halus = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: halus ? 'smooth' : 'auto' })
    document.getElementById('konten')?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={keAtas}
      aria-label={getMessagesUmum(locale).layout.keAtas}
      className="tombol-ke-atas"
      data-tampil={tampil}
      tabIndex={tampil ? 0 : -1}
      aria-hidden={!tampil}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  )
}
