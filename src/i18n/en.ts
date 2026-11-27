import type { id } from './id'
import { beranda } from './halaman/beranda'
import { kebijakanPrivasi } from './halaman/kebijakanPrivasi'
import { halamanLayanan } from './halaman/layanan'
import { tentangKami } from './halaman/tentangKami'
import { umumEn } from './umum.en'

/**
 * Kamus lengkap bahasa Inggris (hanya untuk server).
 * SEMENTARA: copy per halaman masih bahasa Indonesia sampai halamannya di-redesign
 * (Beranda SOH-353, Layanan SOH-354, Tentang Kami SOH-356, Kebijakan Privasi SOH-357).
 */
export const en: typeof id = {
  ...umumEn,
  beranda,
  tentangKami,
  kebijakanPrivasi,
  halamanLayanan,
}
