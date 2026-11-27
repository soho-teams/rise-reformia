import { defaultLocale, getMessages, type Locale } from '@/i18n'
import type { PengaturanSitus } from '@/payload-types'
import { nomorE164 } from './telepon'
import { URL_SITUS, urlAbsolut } from './url'

const organisasi = (locale: Locale = defaultLocale) => ({
  '@type': 'Organization',
  name: getMessages(locale).site.name,
  legalName: getMessages(locale).site.legalName,
  url: URL_SITUS,
  logo: urlAbsolut('/brand/rise-logo.png'),
})

/** Organization untuk Beranda, dengan kontak dari Pengaturan Situs. */
export function jsonLdOrganisasi(
  kontak: Pick<PengaturanSitus, 'emailKontak' | 'telepon' | 'alamat' | 'mediaSosial'>,
  locale: Locale,
) {
  return {
    '@context': 'https://schema.org',
    ...organisasi(locale),
    description: getMessages(locale).site.description,
    email: kontak.emailKontak,
    telephone: nomorE164(kontak.telepon),
    address: kontak.alamat
      ? { '@type': 'PostalAddress', streetAddress: kontak.alamat.replace(/\s*\n\s*/g, ', '), addressCountry: 'ID' }
      : undefined,
    sameAs: kontak.mediaSosial?.map((akun) => akun.url),
  }
}

export function jsonLdArtikel(insight: {
  judul: string
  deskripsi: string
  path: string
  gambar?: string
  terbit?: string | null
  diubah: string
  locale: Locale
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: insight.judul,
    description: insight.deskripsi,
    mainEntityOfPage: urlAbsolut(insight.path),
    image: insight.gambar ? [new URL(insight.gambar, URL_SITUS).toString()] : undefined,
    datePublished: insight.terbit ?? undefined,
    dateModified: insight.diubah,
    inLanguage: insight.locale === 'id' ? 'id-ID' : 'en',
    author: organisasi(insight.locale),
    publisher: organisasi(insight.locale),
  }
}

/** Jejak navigasi dari Beranda; elemen terakhir adalah halaman yang sedang dibuka. */
export function jsonLdRemah(remah: { nama: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: remah.map(({ nama, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: nama,
      item: urlAbsolut(path),
    })),
  }
}

/** Service untuk setiap halaman Layanan, dengan RISE sebagai penyedia. */
export function jsonLdLayanan(layanan: { nama: string; deskripsi: string; path: string; locale: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: layanan.nama,
    serviceType: layanan.nama,
    description: layanan.deskripsi,
    url: urlAbsolut(layanan.path),
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    provider: organisasi(layanan.locale),
  }
}
