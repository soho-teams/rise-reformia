import { defaultLocale, LOCALES, type Locale } from '@/i18n/locale'
import { SLUG_LAYANAN, type SlugLayanan } from '@/layanan'

/**
 * Satu-satunya tempat pemetaan URL ID↔EN (SOH-352). Bahasa Indonesia tanpa awalan,
 * bahasa Inggris di bawah `/en` dengan segmen dan slug Layanan terjemahan.
 * Parameter query (`?kategori=`, `?layanan=`) selalu memakai slug Layanan internal.
 */
const AWALAN: Record<Locale, string> = { id: '', en: '/en' }

const SEGMEN = {
  id: { layanan: 'layanan', insight: 'insight', tentangKami: 'tentang-kami', kontak: 'kontak', kebijakanPrivasi: 'kebijakan-privasi' },
  en: { layanan: 'services', insight: 'insights', tentangKami: 'about-us', kontak: 'contact', kebijakanPrivasi: 'privacy-policy' },
} satisfies Record<Locale, Record<string, string>>

/** Slug URL halaman Layanan per bahasa. */
export const SLUG_URL_LAYANAN: Record<Locale, Record<SlugLayanan, string>> = {
  id: Object.fromEntries(SLUG_LAYANAN.map((s) => [s, s])) as Record<SlugLayanan, string>,
  en: {
    'konsultasi-manajemen': 'management-consulting',
    'konsultasi-bisnis': 'business-consulting',
    'psikologi-industri-organisasi': 'industrial-organizational-psychology',
    'pelatihan-pengembangan': 'training-development',
  },
}

/** Slug Layanan internal dari slug di URL, atau undefined bila tidak dikenal. */
export const slugLayananDariUrl = (locale: Locale, slugUrl: string): SlugLayanan | undefined =>
  SLUG_LAYANAN.find((s) => SLUG_URL_LAYANAN[locale][s] === slugUrl)

export function rute(locale: Locale = defaultLocale) {
  const awal = AWALAN[locale]
  const s = SEGMEN[locale]
  const beranda = awal || '/'
  const insight = `${awal}/${s.insight}`
  const kontak = `${awal}/${s.kontak}`
  return {
    beranda,
    // Indeks Layanan berupa bagian di Beranda.
    layanan: `${beranda}#layanan`,
    insight,
    tentangKami: `${awal}/${s.tentangKami}`,
    kontak,
    kebijakanPrivasi: `${awal}/${s.kebijakanPrivasi}`,
    layananDetail: (slug: SlugLayanan) => `${awal}/${s.layanan}/${SLUG_URL_LAYANAN[locale][slug]}`,
    /** Form Kontak dengan Layanan diminati sudah terpilih. */
    kontakLayanan: (slug: SlugLayanan) => `${kontak}?layanan=${slug}`,
    insightDetail: (slug: string) => `${insight}/${slug}`,
    /** Daftar Insight yang disaring per Kategori Insight. */
    insightKategori: (slug: SlugLayanan) => `${insight}?kategori=${slug}`,
  }
}

export type Rute = ReturnType<typeof rute>

/** Bahasa dari pathname: `/en` dan turunannya berbahasa Inggris, selain itu bahasa Indonesia. */
export const localeDariPath = (pathname: string): Locale =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id'

/**
 * Halaman padanan `pathname` dalam bahasa `ke`, untuk tombol bahasa dan hreflang.
 * Slug Insight dipakai apa adanya; halaman yang tidak dikenal diarahkan ke Beranda bahasa tujuan.
 */
export function padanan(path: string, ke: Locale): string {
  // Query (misalnya ?kategori=) dan hash ikut ke padanannya karena nilainya sama di semua bahasa.
  const potong = path.search(/[?#]/)
  const [pathname, ekor] = potong < 0 ? [path, ''] : [path.slice(0, potong), path.slice(potong)]
  const hasil = padananPath(pathname, ke)
  return ekor && hasil !== rute(ke).beranda ? `${hasil}${ekor}` : hasil
}

function padananPath(pathname: string, ke: Locale): string {
  const dari = localeDariPath(pathname)
  const sisa = pathname.slice(AWALAN[dari].length).replace(/\/+$/, '')
  const [segmen, param, ...lebih] = sisa.split('/').filter(Boolean)
  const tujuan = rute(ke)
  if (!segmen) return tujuan.beranda
  const s = SEGMEN[dari]
  if (lebih.length > 0) return tujuan.beranda
  if (segmen === s.layanan && param) {
    const slug = slugLayananDariUrl(dari, param)
    return slug ? tujuan.layananDetail(slug) : tujuan.beranda
  }
  if (segmen === s.insight) return param ? tujuan.insightDetail(param) : tujuan.insight
  if (param) return tujuan.beranda
  if (segmen === s.tentangKami) return tujuan.tentangKami
  if (segmen === s.kontak) return tujuan.kontak
  if (segmen === s.kebijakanPrivasi) return tujuan.kebijakanPrivasi
  return tujuan.beranda
}

/** Pasangan hreflang untuk satu halaman: setiap bahasa ke path-nya sendiri. */
export const alternatifBahasa = (pathname: string): Record<Locale, string> =>
  Object.fromEntries(LOCALES.map((l) => [l, padanan(pathname, l)])) as Record<Locale, string>
