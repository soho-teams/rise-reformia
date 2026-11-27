import type { id } from './id'
import { berandaEn } from './halaman/beranda.en'
import { kebijakanPrivasi } from './halaman/kebijakanPrivasi'
import { halamanLayananEn, layananBersamaEn } from './halaman/layanan.en'
import { tentangKami } from './halaman/tentangKami'
import { umumEn } from './umum.en'

/**
 * Kamus lengkap bahasa Inggris (hanya untuk server).
 * SEMENTARA: copy halaman yang belum di-redesign masih bahasa Indonesia
 * (Tentang Kami SOH-356, Kebijakan Privasi SOH-357).
 */
export const en: typeof id = {
  ...umumEn,
  beranda: berandaEn,
  tentangKami,
  kebijakanPrivasi,
  halamanLayanan: halamanLayananEn,
  layananBersama: layananBersamaEn,
}
