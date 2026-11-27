import React from 'react'

import { KerangkaSitus, metadataSitus } from '@/halaman/KerangkaSitus'

// Revalidasi on-demand (revalidasiSitus) hanya tercatat di memori server. Bila server restart
// sebelum halaman yang ditandai diminta lagi, cache di disk tetap versi lama; batas umur ini
// memastikan konten basi pulih sendiri paling lama satu jam.
export const revalidate = 3600

export const metadata = metadataSitus('id')

/** Root layout situs publik bahasa Indonesia. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <KerangkaSitus locale="id">{children}</KerangkaSitus>
}
