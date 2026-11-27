import type { id } from './id'
import { berandaEn } from './halaman/beranda.en'
import { kebijakanPrivasi } from './halaman/kebijakanPrivasi'
import { halamanLayananEn, layananBersamaEn } from './halaman/layanan.en'
import { tentangKamiEn } from './halaman/tentangKami.en'
import { umumEn } from './umum.en'

/**
 * Kamus lengkap bahasa Inggris (hanya untuk server).
 * SEMENTARA: copy halaman yang belum di-redesign masih bahasa Indonesia
 * (Kebijakan Privasi SOH-357).
 */
export const en: typeof id = {
  ...umumEn,
  beranda: berandaEn,
  tentangKami: tentangKamiEn,
  kebijakanPrivasi,
  halamanLayanan: halamanLayananEn,
  layananBersama: layananBersamaEn,
}
