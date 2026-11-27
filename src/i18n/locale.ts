/** Bahasa situs publik. `id` tanpa awalan URL; `en` di bawah `/en` (SOH-352). */
export const LOCALES = ['id', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const defaultLocale: Locale = 'id'

export const localeValid = (nilai: unknown): nilai is Locale =>
  typeof nilai === 'string' && (LOCALES as readonly string[]).includes(nilai)

/** Kode locale Open Graph per bahasa. */
export const LOCALE_OG: Record<Locale, string> = { id: 'id_ID', en: 'en_US' }

/** Kode BCP 47 untuk Intl (tanggal, angka). */
export const LOCALE_INTL: Record<Locale, string> = { id: 'id-ID', en: 'en-GB' }
