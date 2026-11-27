/**
 * Empat Layanan RISE, dalam urutan tampil. Slug dipakai di URL halaman Layanan (bahasa Indonesia)
 * dan di isian Layanan diminati pada form Lead. Slug URL bahasa Inggris ada di src/situs/rute.ts.
 */
export const SLUG_LAYANAN = [
  'konsultasi-manajemen',
  'konsultasi-bisnis',
  'psikologi-industri-organisasi',
  'pelatihan-pengembangan',
] as const
export type SlugLayanan = (typeof SLUG_LAYANAN)[number]

export const slugLayananValid = (nilai: unknown): nilai is SlugLayanan =>
  typeof nilai === 'string' && (SLUG_LAYANAN as readonly string[]).includes(nilai)
