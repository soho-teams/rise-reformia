import {
  ArrowRight,
  ChartNoAxesColumn,
  Layers,
  MessageCircle,
  MessagesSquare,
  Puzzle,
  Search,
  Sprout,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { AngkaNaik } from '@/components/animasi/AngkaNaik'
import { IKON_SEKTOR, type KodeIkonSektor } from '@/components/ikonSektor'
import { JsonLd } from '@/components/JsonLd'
import { getMessages, type Locale } from '@/i18n'
import { gambar } from '@/insight/tampilan'
import { SLUG_LAYANAN } from '@/layanan'
import { bagianOpsionalHalaman } from '@/situs/bagianOpsional'
import { jsonLdOrganisasi } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { pengaturanSitusHalaman } from '@/situs/pengaturan'
import { rute } from '@/situs/rute'
import { tautanWhatsapp } from '@/situs/telepon'
import { TabLayanan } from './beranda/TabLayanan'

const IKON_SOROTAN = [Layers, Search, MessagesSquare]
const IKON_PILAR = [Layers, ChartNoAxesColumn, Puzzle, Sprout]

export const metadataBeranda = (locale: Locale) =>
  metadataHalaman({ ...getMessages(locale).beranda.meta, path: rute(locale).beranda })

/** Beranda redesign (docs/rise-reformia.pen, SOH-353). */
export async function Beranda({ locale }: { locale: Locale }) {
  const pesan = getMessages(locale)
  const t = pesan.beranda
  const r = rute(locale)
  const [kontak, { klien, testimoni, pengalaman }] = await Promise.all([
    pengaturanSitusHalaman(locale),
    bagianOpsionalHalaman(locale),
  ])
  const nomor = (n: number) => String(n + 1).padStart(2, '0')

  return (
    <>
      <JsonLd data={jsonLdOrganisasi(kontak, locale)} />

      <section className="hero-foto hero-beranda">
        <Image src={t.hero.foto.src} alt="" fill priority sizes="100vw" className="hero-foto__gambar" />
        <div className="wadah hero-beranda__isi">
          <div className="hero-beranda__teks">
            <p className="label-garis">{t.hero.label}</p>
            <h1 className="hero-beranda__judul">
              {t.hero.judul} <span className="hero-beranda__lanjutan">{t.hero.judulLanjutan}</span>
            </h1>
            <p className="hero-beranda__pengantar">{t.hero.pengantar}</p>
            <div className="hero-beranda__aksi">
              <Link href={r.kontak} className="tombol tombol--aksen tombol--besar">
                {t.hero.ctaUtama}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="#layanan" className="tombol tombol--garis-terang tombol--besar">
                {t.hero.ctaKedua}
              </Link>
            </div>
          </div>
          <p className="kartu-bukti">
            <strong>{pengalaman.jumlahKlien}</strong> {t.keteranganJumlahKlien}
          </p>
        </div>
      </section>

      <div className="sorotan-beranda">
        <div className="wadah">
          <ul className="sorotan-beranda__daftar">
          {t.sorotan.map(({ judul, isi }, i) => {
            const Ikon = IKON_SOROTAN[i]
            return (
              <li key={judul}>
                <span aria-hidden="true" className="ikon-bulat">
                  <Ikon size={22} />
                </span>
                <div>
                  <p className="sorotan-beranda__judul">{judul}</p>
                  <p className="sorotan-beranda__isi">{isi}</p>
                </div>
              </li>
            )
          })}
          </ul>
        </div>
      </div>

      <section id="layanan" aria-labelledby="judul-layanan" className="wadah bagian-beranda layanan-beranda">
        <div className="kepala-bagian">
          <div>
            <p className="label-bagian">{t.layanan.label}</p>
            <h2 id="judul-layanan" className="judul-bagian">
              {t.layanan.judul}
            </h2>
          </div>
          <p className="kepala-bagian__pengantar">{t.layanan.pengantar}</p>
        </div>
        <div className="layanan-beranda__isi">
          <TabLayanan
            label={{ daftar: t.layanan.labelTab, lingkup: t.layanan.labelLingkup, lihatDetail: t.layanan.lihatDetail }}
            items={SLUG_LAYANAN.map((slug) => ({
              slug,
              nama: pesan.layanan[slug],
              ...t.layanan.panel[slug],
              href: r.layananDetail(slug),
              foto: { src: `/foto/layanan-${slug}.jpg`, alt: t.layanan.altFoto[slug] },
            }))}
          />
          <div className="layanan-beranda__ragu">
            <p>{t.layanan.ragu.tanya}</p>
            <Link href={r.kontak} className="tautan-panah">
              {t.layanan.ragu.tautan}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-persoalan" className="bagian--abu">
        <div className="wadah bagian-beranda persoalan-beranda">
          <div className="persoalan-beranda__kiri">
            <p className="label-bagian">{t.persoalan.label}</p>
            <h2 id="judul-persoalan" className="judul-bagian">
              {t.persoalan.judul}
            </h2>
            <p className="teks-redup">{t.persoalan.penutup}</p>
            <Link href={r.kontak} className="tautan-panah tautan-panah--besar">
              {t.persoalan.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ol className="persoalan-beranda__daftar" data-muncul-urut>
            {t.persoalan.butir.map(({ label, isi }, i) => (
              <li key={label}>
                <p className="persoalan-beranda__tanda">
                  <span aria-hidden="true">{nomor(i)}</span>
                  {label}
                </p>
                <p className="persoalan-beranda__isi">{isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="judul-alasan" className="bagian--navy">
        <div className="wadah bagian-beranda alasan-beranda">
          <div className="alasan-beranda__atas">
            <div className="alasan-beranda__pernyataan">
              <div>
                <p className="label-bagian label-bagian--aksen">{t.alasan.label}</p>
                <h2 id="judul-alasan" className="alasan-beranda__judul">
                  {t.alasan.judul}
                </h2>
              </div>
              <p className="teks-redup">{t.alasan.bukti}</p>
            </div>
            <p className="alasan-beranda__angka">
              <strong>
                <AngkaNaik nilai={pengalaman.jumlahKlien} />
              </strong> {t.keteranganJumlahKlien}
            </p>
          </div>
          <ul className="alasan-beranda__pilar" data-muncul-urut>
            {t.alasan.pilar.map(({ judul, isi }, i) => {
              const Ikon = IKON_PILAR[i]
              return (
                <li key={judul}>
                  <div className="alasan-beranda__pilar-atas">
                    <span aria-hidden="true" className="ikon-bulat ikon-bulat--gelap">
                      <Ikon size={22} />
                    </span>
                    <span aria-hidden="true" className="alasan-beranda__nomor">
                      {nomor(i)}
                    </span>
                  </div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {(pengalaman.sektor.length > 0 || klien.length > 0) && (
        <section
          aria-labelledby="judul-klien"
          className="wadah bagian-beranda klien-beranda"
          data-tanpa-logo={klien.length === 0 || undefined}
        >
          <div className="klien-beranda__pengantar">
            <p className="label-bagian">{t.klien.label}</p>
            <h2 id="judul-klien" className="judul-bagian">
              {t.klien.judul}
            </h2>
            <p className="teks-redup">{t.klien.pengantar}</p>
          </div>
          {pengalaman.sektor.length > 0 && (
            <ul aria-label={t.klien.labelSektor} className="klien-beranda__sektor" data-muncul-urut>
              {pengalaman.sektor.map(({ nama, jumlah, ikon }) => {
                const Ikon = IKON_SEKTOR[ikon as KodeIkonSektor]?.ikon ?? IKON_SEKTOR.briefcase.ikon
                return (
                  <li key={nama}>
                    <Ikon size={18} aria-hidden="true" />
                    <span className="klien-beranda__sektor-nama">{nama}</span>
                    <span className="klien-beranda__sektor-jumlah">
                      <AngkaNaik nilai={String(jumlah)} />
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
          {klien.length > 0 && (
            <figure className="klien-beranda__logo">
              <ul aria-label={t.klien.labelLogo}>
                {klien.map((k) => {
                  const logo = gambar(k.logo, 'kartu')
                  return (
                    <li key={k.id}>
                      {logo ? <Image src={logo.src} alt={k.nama} width={150} height={64} /> : <span>{k.nama}</span>}
                    </li>
                  )
                })}
              </ul>
              <figcaption>{t.klien.keteranganLogo(pengalaman.jumlahKlien)}</figcaption>
            </figure>
          )}
        </section>
      )}

      {testimoni.length > 0 && (
        <section aria-labelledby="judul-testimoni" className="bagian--abu">
          <div className="wadah testimoni">
            <h2 id="judul-testimoni" className="judul-3">
              {t.testimoni.judul}
            </h2>
            <div className="testimoni__daftar">
              {testimoni.map((kutipan) => (
                <figure key={kutipan.id}>
                  <blockquote>“{kutipan.kutipan}”</blockquote>
                  <figcaption>
                    <strong>{kutipan.nama}</strong>, {kutipan.jabatan}, {kutipan.perusahaan}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="judul-alur" className="bagian--abu">
        <div className="wadah bagian-beranda alur-beranda">
          <div>
            <p className="label-bagian">{t.alur.label}</p>
            <h2 id="judul-alur" className="judul-bagian">
              {t.alur.judul}
            </h2>
          </div>
          <ol className="alur-beranda__langkah" data-muncul-urut>
            {t.alur.langkah.map(({ judul, isi, isiTanpaWhatsapp }, i) => (
              <li key={judul}>
                <span aria-hidden="true" className="alur-beranda__titik">
                  {i + 1}
                </span>
                <h3>{judul}</h3>
                <p className="teks-redup">{kontak.whatsapp ? isi : (isiTanpaWhatsapp ?? isi)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="judul-penutup" className="penutup-gelap">
        <div className="wadah penutup-gelap__isi">
          <div>
            <h2 id="judul-penutup" className="penutup-gelap__judul">
              {t.penutup.judul}
            </h2>
            <p>{t.penutup.isi}</p>
          </div>
          <div className="penutup-gelap__aksi">
            <Link href={r.kontak} className="tombol tombol--aksen tombol--besar">
              {t.penutup.ctaUtama}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {kontak.whatsapp && (
              <a
                href={tautanWhatsapp(kontak.whatsapp, kontak.pesanWhatsapp)}
                className="tombol tombol--garis-terang tombol--besar"
                rel="noopener"
                target="_blank"
              >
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
