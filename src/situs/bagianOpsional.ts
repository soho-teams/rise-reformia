import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import type { Locale } from '@/i18n'

/**
 * Data bagian opsional untuk halaman publik: Konsultan, Klien, dan testimoni (kosong bila
 * toggle-nya mati, jadi halaman cukup menyembunyikan daftar kosong), ditambah angka dan sektor
 * pengalaman Klien dalam bahasa `locale`.
 */
export async function bagianOpsionalPublik(payload: Payload, locale: Locale = 'id') {
  const global = await payload.findGlobal({ slug: 'bagian-opsional', depth: 0, locale })
  const ambil = async <S extends 'konsultan' | 'klien' | 'testimoni'>(collection: S, tampil: boolean | null | undefined) =>
    tampil
      ? (await payload.find({ collection, depth: 1, pagination: false, sort: 'urutan', overrideAccess: false, locale })).docs
      : []
  const [konsultan, klien, testimoni] = await Promise.all([
    ambil('konsultan', global.tampilKonsultan),
    ambil('klien', global.tampilKlien),
    ambil('testimoni', global.tampilTestimoni),
  ])
  const pengalaman = {
    jumlahKlien: global.jumlahKlien || '35+',
    sektor: (global.sektor ?? []).map(({ nama, jumlah, ikon }) => ({ nama, jumlah, ikon })),
  }
  return { konsultan, klien, testimoni, pengalaman }
}

export const bagianOpsionalHalaman = cache(async (locale: Locale) => bagianOpsionalPublik(await getPayload({ config }), locale))
