'use client'

import { useEffect, useRef, useState } from 'react'

const DURASI = 1400

/**
 * Angka seperti "35+" atau "14" yang menghitung naik dari 0 saat pertama terlihat. HTML dari
 * server selalu memuat nilai akhirnya. Teks tanpa angka di depan, angka yang sudah terlihat saat
 * halaman dibuka, dan pilihan "kurangi gerakan" menampilkan nilai akhir tanpa animasi.
 */
export function AngkaNaik({ nilai }: { nilai: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [tampil, setTampil] = useState(nilai)

  useEffect(() => {
    const el = ref.current
    const cocok = /^(\d+)(.*)$/s.exec(nilai)
    if (!el || !cocok || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return

    const akhir = Number(cocok[1])
    const akhiran = cocok[2]
    let bingkai = 0
    setTampil(`0${akhiran}`)
    const pengamat = new IntersectionObserver(
      ([entri]) => {
        if (!entri?.isIntersecting) return
        pengamat.disconnect()
        const mulai = performance.now()
        const langkah = (sekarang: number) => {
          const t = Math.min(1, (sekarang - mulai) / DURASI)
          setTampil(`${Math.round(akhir * (1 - (1 - t) ** 3))}${akhiran}`)
          if (t < 1) bingkai = requestAnimationFrame(langkah)
        }
        bingkai = requestAnimationFrame(langkah)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    pengamat.observe(el)
    return () => {
      pengamat.disconnect()
      cancelAnimationFrame(bingkai)
      setTampil(nilai)
    }
  }, [nilai])

  return <span ref={ref}>{tampil}</span>
}
