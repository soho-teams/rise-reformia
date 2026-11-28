import { ArrowRight, Bookmark, Check, ChevronRight, Info, MessageCircle, Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { IKON } from '@/components/ikon'
import { JsonLd } from '@/components/JsonLd'
import { PenandaData } from '@/components/PenandaData'
import { getMessages, type Locale } from '@/i18n'
import { jsonLdLayanan, jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { pengaturanSitusHalaman } from '@/situs/pengaturan'
import { rute, SLUG_URL_LAYANAN, slugLayananDariUrl } from '@/situs/rute'
import { tautanWhatsapp } from '@/situs/telepon'
import { situsTerindeks } from '@/situs/url'

export type PropsLayanan = { params: Promise<{ slug: string }> }

/** Slug URL semua halaman Layanan dalam satu bahasa. */
export const paramsLayanan = (locale: Locale) => Object.values(SLUG_URL_LAYANAN[locale]).map((slug) => ({ slug }))

export async function metadataLayanan(locale: Locale, { params }: PropsLayanan) {
  const slug = slugLayananDariUrl(locale, (await params).slug)
  if (!slug) return {}
  return metadataHalaman({ ...getMessages(locale).halamanLayanan[slug].meta, path: rute(locale).layananDetail(slug) })
}

const nomor = (i: number) => String(i + 1).padStart(2, '0')

/** Halaman Layanan redesign (docs/rise-reformia.pen, SOH-354). */
export async function HalamanLayanan({ locale, params }: PropsLayanan & { locale: Locale }) {
  const slug = slugLayananDariUrl(locale, (await params).slug)
  if (!slug) notFound()
  const pesan = getMessages(locale)
  const b = pesan.layananBersama
  const t = pesan.halamanLayanan[slug]
  const nama = pesan.layanan[slug]
  const r = rute(locale)
  const kontak = await pengaturanSitusHalaman(locale)
  const faq = t.faq.filter((f) => 'jawab' in f || !situsTerindeks())
  const wa = kontak.whatsapp ? tautanWhatsapp(kontak.whatsapp, t.pesanWhatsapp) : undefined

  return (
    <>
      <JsonLd data={jsonLdLayanan({ nama, deskripsi: t.meta.description, path: r.layananDetail(slug), locale })} />
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: pesan.layout.nav.layanan, path: r.layanan },
          { nama, path: r.layananDetail(slug) },
        ])}
      />

      <section className="hero-foto hero-layanan">
        <Image src={t.foto.src} alt={t.foto.alt} fill priority sizes="100vw" className="hero-foto__gambar" />
        <div className="wadah hero-layanan__isi">
          <nav aria-label={pesan.halamanLayananUmum.lokasiHalaman} className="remah-terang">
            <Link href={r.beranda}>{pesan.layout.nav.beranda}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href={r.layanan}>{pesan.layout.nav.layanan}</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{nama}</span>
          </nav>
          <h1 className="hero-layanan__judul">{t.judul}</h1>
          <p className="hero-layanan__pengantar">{t.pengantar}</p>
          <div className="hero-layanan__aksi">
            <Link href={r.kontakLayanan(slug)} className="tombol tombol--aksen tombol--besar">
              {b.ctaUtama}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {wa && (
              <a href={wa} className="tombol tombol--garis-terang tombol--besar" rel="noopener" target="_blank">
                <MessageCircle size={18} aria-hidden="true" />
                {pesan.halamanLayananUmum.chatWhatsapp}
              </a>
            )}
          </div>
        </div>
        <div className="strip-lingkup">
          <div className="wadah strip-lingkup__isi">
            <p className="strip-lingkup__label">{b.labelLingkupSingkat}</p>
            <ol>
              {t.lingkupSingkat.map((l, i) => (
                <li key={l}>
                  <span aria-hidden="true">{nomor(i)}</span>
                  {l}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-tanda" className="bagian--abu">
        <div className="wadah bagian-layanan tanda-layanan">
          <div className="kepala-bagian">
            <div>
              <p className="label-bagian">{b.tanda.label}</p>
              <h2 id="judul-tanda" className="judul-bagian">
                {t.tanda.judul}
              </h2>
            </div>
            <p className="kepala-bagian__pengantar">{t.tanda.pengantar}</p>
          </div>
          <ul className="tanda-layanan__daftar" data-muncul-urut>
            {t.tanda.butir.map(({ judul, isi, ikon }, i) => {
              const Ikon = IKON[ikon]
              return (
                <li key={judul} className="kartu-garis">
                  <div className="kartu-garis__atas">
                    <span aria-hidden="true" className="ikon-bulat ikon-bulat--kecil">
                      <Ikon size={20} />
                    </span>
                    <span aria-hidden="true" className="kartu-garis__nomor">
                      {nomor(i)}
                    </span>
                  </div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </li>
              )
            })}
            <li className="tanda-layanan__ajakan">
              <p>{b.tanda.ctaJudul}</p>
              <Link href={r.kontakLayanan(slug)} className="tautan-panah tautan-panah--aksen">
                {b.tanda.ctaTautan}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="judul-lingkup" className="wadah bagian-layanan dua-kolom-layanan">
        <div className="dua-kolom-layanan__kiri">
          <p className="label-bagian">{t.lingkup.label}</p>
          <h2 id="judul-lingkup" className="judul-bagian">
            {t.lingkup.judul}
          </h2>
          <p className="teks-redup">{t.lingkup.pengantar}</p>
          {t.lingkup.tema && (
            <div className="tema-lain">
              <h3>{t.lingkup.tema.judul}</h3>
              <ul>
                {t.lingkup.tema.butir.map((tema) => (
                  <li key={tema}>
                    <Bookmark size={14} aria-hidden="true" />
                    {tema}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <ol className="lingkup-layanan">
          {t.lingkup.butir.map(({ judul, isi, ikon }, i) => {
            const Ikon = IKON[ikon]
            return (
              <li key={judul}>
                <span aria-hidden="true" className="lingkup-layanan__nomor">
                  {nomor(i)}
                </span>
                <div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </div>
                <Ikon size={24} aria-hidden="true" className="lingkup-layanan__ikon" />
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="judul-hasil" className="bagian--navy">
        <div className="wadah bagian-layanan hasil-layanan">
          <div>
            <p className="label-bagian label-bagian--aksen">{b.hasil.label}</p>
            <h2 id="judul-hasil" className="judul-bagian judul-bagian--terang">
              {t.hasil.judul}
            </h2>
          </div>
          <ul className="hasil-layanan__daftar" data-muncul-urut>
            {t.hasil.butir.map(({ judul, isi }) => (
              <li key={judul}>
                <span aria-hidden="true" className="hasil-layanan__centang">
                  <Check size={18} />
                </span>
                <h3>{judul}</h3>
                <p>{isi}</p>
              </li>
            ))}
          </ul>
          <p className="hasil-layanan__catatan">
            <Info size={18} aria-hidden="true" />
            {t.hasil.catatan}
          </p>
        </div>
      </section>

      <section aria-labelledby="judul-pendekatan" className="bagian--abu">
        <div className="wadah bagian-layanan pendekatan-layanan">
          <div className="kepala-bagian">
            <div>
              <p className="label-bagian">{b.pendekatan.label}</p>
              <h2 id="judul-pendekatan" className="judul-bagian">
                {b.pendekatan.judul}
              </h2>
            </div>
            <p className="kepala-bagian__pengantar">{b.pendekatan.pengantar}</p>
          </div>
          <ol className="pendekatan-layanan__langkah" data-muncul-urut>
            {b.pendekatan.langkah.map(({ nama: namaLangkah, padanan, ikon, isi }, i) => {
              const Ikon = IKON[ikon]
              return (
                <li key={namaLangkah} className="kartu-garis">
                  <div className="kartu-garis__atas">
                    <Ikon size={24} aria-hidden="true" className="pendekatan-layanan__ikon" />
                    <span aria-hidden="true" className="kartu-garis__nomor">
                      {nomor(i)}
                    </span>
                  </div>
                  <h3>
                    {namaLangkah}
                    {padanan && <span className="pendekatan-layanan__padanan">{padanan}</span>}
                  </h3>
                  <p>{isi}</p>
                </li>
              )
            })}
          </ol>
          {t.format && (
            <div className="format-layanan">
              <p>{t.format.label}</p>
              <ul>
                {t.format.butir.map(({ label, ikon }) => {
                  const Ikon = IKON[ikon]
                  return (
                    <li key={label}>
                      <Ikon size={16} aria-hidden="true" />
                      {label}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          {t.jaminan && (
            <ul className="jaminan-layanan">
              {t.jaminan.map(({ judul, isi, ikon }) => {
                const Ikon = IKON[ikon]
                return (
                  <li key={judul}>
                    <span aria-hidden="true" className="ikon-bulat ikon-bulat--aksen">
                      <Ikon size={22} />
                    </span>
                    <div>
                      <h3>{judul}</h3>
                      <p>{isi}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>

      {faq.length > 0 && (
        <section aria-labelledby="judul-faq" className="wadah bagian-layanan dua-kolom-layanan">
          <div className="dua-kolom-layanan__kiri">
            <p className="label-bagian">{b.faq.label}</p>
            <h2 id="judul-faq" className="judul-bagian">
              {b.faq.judul}
            </h2>
            <Link href={r.kontakLayanan(slug)} className="tautan-panah tautan-panah--besar">
              {b.faq.tautan}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-layanan">
            {faq.map((f, i) => (
              <details key={f.tanya} open={i === 0}>
                <summary>
                  <span>{f.tanya}</span>
                  <span aria-hidden="true" className="faq-layanan__tanda">
                    <Plus size={18} className="faq-layanan__plus" />
                    <Minus size={18} className="faq-layanan__minus" />
                  </span>
                </summary>
                {'jawab' in f ? <p>{f.jawab}</p> : <PenandaData>{f.penanda}</PenandaData>}
              </details>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="judul-penutup" className="penutup-gelap">
        <div className="wadah penutup-gelap__isi">
          <div>
            <h2 id="judul-penutup" className="penutup-gelap__judul">
              {t.penutup.judul}
            </h2>
            <p>{t.penutup.isi}</p>
          </div>
          <div className="penutup-gelap__aksi">
            <Link href={r.kontakLayanan(slug)} className="tombol tombol--aksen tombol--besar">
              {b.ctaPenutup}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {wa && (
              <a href={wa} className="tombol tombol--garis-terang tombol--besar" rel="noopener" target="_blank">
                {pesan.halamanLayananUmum.chatWhatsapp}
                <MessageCircle size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
