import type { id } from './id'
import { berandaEn } from './halaman/beranda.en'
import { kebijakanPrivasiEn } from './halaman/kebijakanPrivasi.en'
import { halamanLayananEn, layananBersamaEn } from './halaman/layanan.en'
import { tentangKamiEn } from './halaman/tentangKami.en'
import { umumEn } from './umum.en'

/** Kamus lengkap bahasa Inggris (hanya untuk server). Draf terjemahan: PERLU TINJAUAN RISE. */
export const en: typeof id = {
  ...umumEn,
  beranda: berandaEn,
  tentangKami: tentangKamiEn,
  kebijakanPrivasi: kebijakanPrivasiEn,
  halamanLayanan: halamanLayananEn,
  layananBersama: layananBersamaEn,
}
