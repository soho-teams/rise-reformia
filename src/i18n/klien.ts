import { defaultLocale, type Locale } from './locale'
import { umum } from './umum'
import { umumEn } from './umum.en'

/**
 * Hanya teks umum, untuk komponen client ('use client') dan modul yang mereka impor. Modul ini
 * sengaja tidak mengimpor kamus lengkap (./id, ./en), supaya copy semua halaman tidak ikut ke browser.
 * Impor dari '@/i18n/klien', bukan dari '@/i18n'.
 */
export type MessagesUmum = typeof umum

const kamusUmum: Record<Locale, MessagesUmum> = { id: umum, en: umumEn }

export const getMessagesUmum = (locale: Locale = defaultLocale): MessagesUmum => kamusUmum[locale]

export { defaultLocale, LOCALES, localeValid, type Locale } from './locale'
