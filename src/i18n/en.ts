import type { id } from './id'
import { berandaEn } from './halaman/beranda.en'
import { kebijakanPrivasi } from './halaman/kebijakanPrivasi'
import { halamanLayanan } from './halaman/layanan'
import { tentangKami } from './halaman/tentangKami'
import { umumEn } from './umum.en'

/**
 * Kamus lengkap bahasa Inggris (hanya untuk server).
 * SEMENTARA: copy halaman yang belum di-redesign masih bahasa Indonesia
 * (Layanan SOH-354, Tentang Kami SOH-356, Kebijakan Privasi SOH-357).
 */
export const en: typeof id = {
  ...umumEn,
  beranda: berandaEn,
  tentangKami,
  kebijakanPrivasi,
  halamanLayanan,
}
