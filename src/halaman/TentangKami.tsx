import { ChartNoAxesColumn, ChevronRight, Eye, Flag, Layers, Plus, Puzzle, Sprout } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Fragment } from 'react'

import { IKON } from '@/components/ikon'
import { JsonLd } from '@/components/JsonLd'
import { KartuKonsultan } from '@/components/Kartu'
import { getMessages, type Locale } from '@/i18n'
import { gambar } from '@/insight/tampilan'
import { bagianOpsionalHalaman } from '@/situs/bagianOpsional'
import { jsonLdRemah } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { rute } from '@/situs/rute'

const IKON_PILAR = [Layers, ChartNoAxesColumn, Puzzle, Sprout]
const nomor = (i: number) => String(i + 1).padStart(2, '0')

export const metadataTentangKami = (locale: Locale) =>
  metadataHalaman({ ...getMessages(locale).tentangKami.meta, path: rute(locale).tentangKami })

/** Tentang Kami redesign (docs/rise-reformia.pen, SOH-356). */
export async function TentangKami({ locale }: { locale: Locale }) {
  const pesan = getMessages(locale)
  const t = pesan.tentangKami
  const alasan = pesan.beranda.alasan
  const r = rute(locale)
  const { konsultan, pengalaman } = await bagianOpsionalHalaman(locale)

  return (
    <>
      <JsonLd
        data={jsonLdRemah([
          { nama: pesan.layout.nav.beranda, path: r.beranda },
          { nama: pesan.layout.nav.tentangKami, path: r.tentangKami },
        ])}
      />

      <section className="hero-tentang">
        <div className="wadah">
          <div className="hero-insight__kepala">
            <div>
              <nav aria-label={pesan.halamanLayananUmum.lokasiHalaman} className="remah-terang">
                <Link href={r.beranda}>{pesan.layout.nav.beranda}</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{pesan.layout.nav.tentangKami}</span>
              </nav>
              <h1 className="hero-insight__judul hero-tentang__judul">
                {t.judul.map((baris) => (
                  <span key={baris}>{baris}</span>
                ))}
              </h1>
            </div>
            <p className="hero-insight__subjudul">{t.pengantar}</p>
          </div>
          <div className="hero-tentang__foto">
            <Image src={t.foto.src} alt={t.foto.alt} fill priority sizes="(min-width: 1440px) 1280px, 100vw" />
          </div>
        </div>
      </section>

      <section aria-labelledby="judul-makna" className="wadah bagian-layanan makna-nama">
        <div className="kepala-bagian">
          <div>
            <p className="label-bagian">{t.maknaNama.label}</p>
            <h2 id="judul-makna" className="judul-bagian">
              {t.maknaNama.judul}
            </h2>
          </div>
          <p className="kepala-bagian__pengantar">{t.maknaNama.pengantar}</p>
        </div>
        <ul className="makna-nama__kata">
          {t.maknaNama.kata.map(({ awal, sisa, judul, isi }) => (
            <li key={awal + sisa}>
              <p aria-hidden="true" className="makna-nama__kata-besar">
                <span>{awal}</span>
                {sisa}
              </p>
              <h3>
                <span className="sr-only">{awal + sisa}: </span>
                {judul}
              </h3>
              <p>{isi}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-cerita" className="bagian--abu">
        <div className="wadah bagian-layanan cerita-rise">
          <div className="cerita-rise__kepala">
            <h2 id="judul-cerita" className="label-bagian">
              {t.cerita.label}
            </h2>
            <blockquote>“{t.cerita.kutipan}”</blockquote>
            <p className="cerita-rise__sinergi">
              {t.cerita.sinergi.map((s, i) => (
                <Fragment key={s}>
                  {i > 0 && <Plus size={14} aria-hidden="true" />}
                  <span>{s}</span>
                </Fragment>
              ))}
            </p>
          </div>
          <ol className="cerita-rise__babak" data-muncul-urut>
            {t.cerita.babak.map(({ label, ikon, judul, isi }, i) => {
              const Ikon = IKON[ikon]
              return (
                <li key={label}>
                  <div className="cerita-rise__atas">
                    <p className="cerita-rise__label">
                      <span aria-hidden="true" className="cerita-rise__ikon">
                        <Ikon size={18} />
                      </span>
                      {label}
                    </p>
                    <span aria-hidden="true" className="kartu-garis__nomor">
                      {nomor(i)}
                    </span>
                  </div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="visi-misi">
        <div className="visi-misi__visi">
          <span aria-hidden="true" className="ikon-bulat ikon-bulat--aksen">
            <Eye size={26} />
          </span>
          <h2 className="label-bagian label-bagian--aksen">{t.visi.label}</h2>
          <p className="visi-misi__isi">{t.visi.isi}</p>
          <ul aria-label={t.visi.label} className="visi-misi__kata">
            {t.visi.kataKunci.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
        <div className="visi-misi__misi">
          <h2 className="label-bagian visi-misi__judul-misi">
            <span aria-hidden="true" className="ikon-bulat ikon-bulat--kecil">
              <Flag size={18} />
            </span>
            {t.misi.label}
          </h2>
          <ol>
            {t.misi.butir.map(({ judul, isi }, i) => (
              <li key={judul}>
                <span aria-hidden="true" className="visi-misi__nomor">
                  {nomor(i)}
                </span>
                <div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="judul-nilai" className="wadah bagian-layanan nilai-rise">
        <div className="kepala-bagian">
          <div>
            <p className="label-bagian">{t.nilai.label}</p>
            <h2 id="judul-nilai" className="judul-bagian">
              {t.nilai.judul}
            </h2>
          </div>
          <p className="kepala-bagian__pengantar nilai-rise__ringkas">{t.nilai.ringkas}</p>
        </div>
        <ul className="nilai-rise__daftar" data-muncul-urut>
          {t.nilai.butir.map(({ huruf, nama, padanan, isi }) => (
            <li key={nama}>
              <span aria-hidden="true" className="nilai-rise__huruf">
                {huruf}
              </span>
              <h3>
                {nama}
                {padanan && <span>{padanan}</span>}
              </h3>
              <p>{isi}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="judul-keunggulan" className="bagian--abu">
        <div className="wadah bagian-beranda alasan-beranda alasan-beranda--terang">
          <div className="alasan-beranda__atas">
            <div className="alasan-beranda__pernyataan">
              <div>
                <p className="label-bagian">{t.keunggulan.label}</p>
                <h2 id="judul-keunggulan" className="alasan-beranda__judul">
                  {alasan.judul}
                </h2>
              </div>
              <p className="teks-redup">{alasan.bukti}</p>
            </div>
            <p className="alasan-beranda__angka">
              <strong>{pengalaman.jumlahKlien}</strong> {pesan.beranda.keteranganJumlahKlien}
            </p>
          </div>
          <ul className="alasan-beranda__pilar" data-muncul-urut>
            {alasan.pilar.map(({ judul, isi }, i) => {
              const Ikon = IKON_PILAR[i]
              return (
                <li key={judul}>
                  <div className="alasan-beranda__pilar-atas">
                    <span aria-hidden="true" className="ikon-bulat ikon-bulat--kecil">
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

      {konsultan.length > 0 && (
        <section aria-labelledby="judul-konsultan" className="wadah bagian-layanan konsultan">
          <div className="kepala-bagian">
            <div>
              <h2 id="judul-konsultan" className="judul-bagian">
                {t.konsultan.judul}
              </h2>
            </div>
            <p className="kepala-bagian__pengantar">{t.konsultan.pengantar}</p>
          </div>
          <ul className="konsultan__grid" data-muncul-urut>
            {konsultan.map((k) => {
              const foto = gambar(k.foto, 'kartu')
              return (
                <KartuKonsultan
                  key={k.id}
                  nama={k.nama}
                  jabatan={[k.jabatan, k.keahlian].filter(Boolean).join(' · ')}
                  foto={foto && { src: foto.src, alt: foto.alt }}
                />
              )
            })}
          </ul>
        </section>
      )}
    </>
  )
}
