import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import { defaultLocale, type Locale } from '@/i18n/locale'

/**
 * Pengaturan Situs dibaca di server (tanpa batas akses), karena REST-nya hanya untuk Admin.
 * Pesan WhatsApp dan jam layanan punya versi per bahasa; versi Inggris yang kosong memakai versi Indonesia.
 */
export const ambilPengaturanSitus = (payload: Payload, locale: Locale = defaultLocale) =>
  payload.findGlobal({ slug: 'pengaturan-situs', depth: 0, overrideAccess: true, locale })

/** Untuk server component: satu kali baca per render halaman per bahasa, dipakai bersama footer dan halaman. */
export const pengaturanSitusHalaman = cache(async (locale: Locale) => ambilPengaturanSitus(await getPayload({ config }), locale))

export async function tujuanNotifikasiLead(payload: Payload): Promise<string[]> {
  const { emailNotifikasiLead } = await ambilPengaturanSitus(payload)
  return (emailNotifikasiLead ?? []).map((baris) => baris.email)
}
