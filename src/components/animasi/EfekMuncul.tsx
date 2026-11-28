'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/** Bagian yang sudah di layar saat halaman dibuka tidak dianimasikan, supaya tidak berkedip. */
const diBawahLayar = (el: Element) => el.getBoundingClientRect().top >= window.innerHeight

/**
 * Isi setiap section di <main> muncul pelan (memudar sambil naik) saat digulir ke layar.
 * Hanya isi yang masih di bawah layar yang disembunyikan dulu, dan hanya bila JavaScript jalan,
 * jadi HTML dari server (dan mesin pencari) tetap melihat semua konten. Anak dari elemen
 * `data-muncul-urut` muncul bergantian. Mati bila pengunjung memilih "kurangi gerakan".
 */
export function EfekMuncul() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const target = Array.from(document.querySelectorAll('main section > *')).filter(
      // Hanya section terluar, supaya section bersarang tidak dianimasikan dua kali.
      (el) => !el.parentElement?.parentElement?.closest('section') && diBawahLayar(el),
    )
    const tampilkan = (el: Element) => {
      el.setAttribute('data-muncul', 'ya')
      pengamat.unobserve(el)
    }
    const pengamat = new IntersectionObserver(
      (entri) => entri.forEach((e) => e.isIntersecting && tampilkan(e.target)),
      { rootMargin: '0px 0px -10% 0px' },
    )
    // Lompatan gulir jauh (tombol End, tautan #bagian) bisa melewati isi tanpa pernah memicu
    // pengamat; isi yang sudah di atas layar ditampilkan supaya tidak tertinggal kosong.
    let menunggu = false
    const saatGulir = () => {
      if (menunggu) return
      menunggu = true
      requestAnimationFrame(() => {
        menunggu = false
        document.querySelectorAll('[data-muncul="tunggu"]').forEach((el) => {
          if (el.getBoundingClientRect().bottom < 0) tampilkan(el)
        })
      })
    }
    window.addEventListener('scroll', saatGulir, { passive: true })
    for (const el of target) {
      el.querySelectorAll('[data-muncul-urut]').forEach((daftar) =>
        Array.from(daftar.children).forEach((anak, i) => (anak as HTMLElement).style.setProperty('--urut', String(i))),
      )
      el.setAttribute('data-muncul', 'tunggu')
      pengamat.observe(el)
    }
    return () => {
      pengamat.disconnect()
      window.removeEventListener('scroll', saatGulir)
    }
  }, [pathname])

  return null
}
