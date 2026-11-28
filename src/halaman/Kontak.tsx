import { ArrowUpRight, ChevronRight, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { JsonLd } from '@/components/JsonLd'
import { getMessages, type Locale } from '@/i18n'
import { layananLeadValid } from '@/lead/periksa'
import { jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { pengaturanSitusHalaman } from '@/situs/pengaturan'
import { rute } from '@/situs/rute'
import { hrefTelepon, tautanWhatsapp } from '@/situs/telepon'
import { FormLead } from './kontak/FormLead'

export type PropsKontak = { searchParams: Promise<{ layanan?: string }> }

// Satu URL kanonis walaupun CTA Layanan menambahkan ?layanan=. Selama nomor WhatsApp kosong,
// deskripsinya tidak menyebut WhatsApp.
export async function metadataKontak(locale: Locale) {
  const { meta, deskripsiTanpaWhatsapp } = getMessages(locale).lead
  const { whatsapp } = await pengaturanSitusHalaman(locale)
  return metadataHalaman({ ...meta, description: whatsapp ? meta.description : deskripsiTanpaWhatsapp, path: rute(locale).kontak })
}

/** Tautan pencarian Google Maps dari alamat kantor di Pengaturan Situs. */
const tautanPeta = (alamat: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat.replace(/\s*\n\s*/g, ', '))}`

/** Kontak redesign (docs/rise-reformia.pen, SOH-357): form di kiri, kontak langsung dan peta di kanan. */
export async function Kontak({ locale, searchParams }: PropsKontak & { locale: Locale }) {
  const { layanan } = await searchParams
  const pesan = getMessages(locale)
  const t = pesan.lead
  const k = t.kontakLangsung
  const r = rute(locale)
  const kontak = await pengaturanSitusHalaman(locale)
  const alamat = kontak.alamat?.split('\n').map((b) => b.trim()).filter(Boolean) ?? []
  const wa = kontak.whatsapp ? tautanWhatsapp(kontak.whatsapp, kontak.pesanWhatsapp) : undefined

  const baris = [
    { ikon: Mail, label: k.email, isi: <a href={`mailto:${kontak.emailKontak}`}>{kontak.emailKontak}</a> },
    { ikon: Phone, label: k.telepon, isi: <a href={hrefTelepon(kontak.telepon)}>{kontak.telepon}</a> },
    ...(kontak.jamLayanan ? [{ ikon: Clock3, label: k.jam, isi: <>{kontak.jamLayanan}</> }] : []),
    ...(alamat.length > 0 ? [{ ikon: MapPin, label: k.alamat, isi: <>{alamat.join(', ')}</> }] : []),
  ]

  return (
    <>
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: pesan.layout.nav.kontak, path: r.kontak },
        ])}
      />
      <section className="hero-insight hero-kontak">
        <div className="wadah hero-insight__kepala">
          <div>
            <nav aria-label={pesan.halamanLayananUmum.lokasiHalaman} className="remah-terang">
              <Link href={r.beranda}>{pesan.layout.nav.beranda}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{pesan.layout.nav.kontak}</span>
            </nav>
            <h1 className="hero-kontak__judul">{t.judul}</h1>
          </div>
          <p className="hero-insight__subjudul">{t.subjudul}</p>
        </div>
      </section>

      <div className="badan-kontak">
        <div className="wadah badan-kontak__isi">
          <FormLead
            locale={locale}
            layananAwal={layananLeadValid(layanan) ? layanan : undefined}
            tautanWhatsapp={wa}
          />

          <aside aria-labelledby="judul-langsung" className="kontak-langsung">
            {wa && (
              <div className="kartu-whatsapp">
                <div className="kartu-whatsapp__atas">
                  <span aria-hidden="true" className="kartu-whatsapp__ikon">
                    <MessageCircle size={22} />
                  </span>
                  <div>
                    <p className="kartu-whatsapp__judul">{t.kartuWhatsapp.judul}</p>
                    <p>{t.kartuWhatsapp.isi}</p>
                  </div>
                </div>
                <a href={wa} rel="noopener" target="_blank" className="tombol tombol--aksen">
                  {t.kartuWhatsapp.tombol}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="kartu-kontak">
              <h2 id="judul-langsung">{k.judul}</h2>
              <dl>
                {baris.map(({ ikon: Ikon, label, isi }) => (
                  <div key={label}>
                    <span aria-hidden="true" className="kartu-kontak__ikon">
                      <Ikon size={18} />
                    </span>
                    <div>
                      <dt>{label}</dt>
                      <dd>{isi}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {alamat.length > 0 && (
              <a href={tautanPeta(kontak.alamat ?? '')} target="_blank" rel="noopener" className="kartu-peta">
                <Image src="/foto/kontak-peta.jpg" alt="" fill sizes="(min-width: 1100px) 420px, 100vw" />
                <span className="kartu-peta__tombol">
                  <MapPin size={16} aria-hidden="true" />
                  {t.peta}
                </span>
              </a>
            )}
          </aside>
        </div>
      </div>
    </>
  )
}
