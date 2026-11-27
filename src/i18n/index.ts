import { en } from './en'
import { id } from './id'
import { defaultLocale, type Locale } from './locale'

/** Semua string UI publik lewat modul ini; setiap kamus punya bentuk yang sama. */
export type Messages = typeof id

const dictionaries: Record<Locale, Messages> = { id, en }

export const getMessages = (locale: Locale = defaultLocale): Messages => dictionaries[locale]

export { getMessagesUmum, type MessagesUmum } from './klien'
export { defaultLocale, LOCALE_INTL, LOCALE_OG, LOCALES, localeValid, type Locale } from './locale'
