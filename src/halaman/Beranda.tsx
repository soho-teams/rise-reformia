import Image from 'next/image'
import Link from 'next/link'

import { JsonLd } from '@/components/JsonLd'
import { KartuLayanan } from '@/components/Kartu'
import { KartuInsightDoc } from '@/components/KartuInsightDoc'
import { PenandaData } from '@/components/PenandaData'
import { Tombol } from '@/components/Tombol'
import { TombolChatWhatsapp } from '@/components/TombolChatWhatsapp'
import { getMessages, type Locale } from '@/i18n'
import { insightTerbaru } from '@/insight/data'
import { gambar } from '@/insight/tampilan'
import { SLUG_LAYANAN } from '@/layanan'
import { bagianOpsionalHalaman } from '@/situs/bagianOpsional'
import { jsonLdOrganisasi } from '@/situs/jsonLd'
import { metadataHalaman } from '@/situs/metadata'
import { pengaturanSitusHalaman } from '@/situs/pengaturan'
import { rute } from '@/situs/rute'

export const metadataBeranda = (locale: Locale) =>
  metadataHalaman({ ...getMessages(locale).beranda.meta, path: rute(locale).beranda })

export async function Beranda({ locale }: { locale: Locale }) {
  const pesan = getMessages(locale)
  const t = pesan.beranda
  const r = rute(locale)
  const [kontak, insight, { klien, testimoni }] = await Promise.all([
    pengaturanSitusHalaman(),
    insightTerbaru(2),
    bagianOpsionalHalaman(),
  ])

  return (
    <>
      <JsonLd data={jsonLdOrganisasi(kontak, locale)} />

      <section className="wadah hero-beranda">
        <div className="hero-beranda__teks">
          <h1 className="judul-1">{t.hero.judul}</h1>
          <p className="hero__pengantar">{t.hero.pengantar}</p>
          <div className="hero__aksi">
            <Tombol href={r.kontak} besar>
              {pesan.layout.cta}
            </Tombol>
            <Tombol href="#layanan" varian="teks">
              {t.hero.ctaKedua}
            </Tombol>
          </div>
        </div>
        <div className="hero-beranda__foto">
          <Image src={t.hero.foto.src} alt={t.hero.foto.alt} fill sizes="(min-width: 960px) 520px, 100vw" priority />
        </div>
      </section>

      <div className="wadah">
        <ul className="sorotan">
          {t.sorotan.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <PenandaData>{t.penandaSorotan}</PenandaData>
      </div>

      <section id="layanan" aria-labelledby="judul-layanan" className="wadah ringkasan-layanan">
        <div className="ringkasan-layanan__kepala">
          <h2 id="judul-layanan" className="judul-2">
            {t.layanan.judul}
          </h2>
          <p className="teks-redup">{t.layanan.pengantar}</p>
        </div>
        <ul className="ringkasan-layanan__daftar">
          {SLUG_LAYANAN.map((slug) => (
            <KartuLayanan key={slug} judul={pesan.layanan[slug]} ringkasan={t.layanan.ringkasan[slug]} href={r.layananDetail(slug)} locale={locale} />
          ))}
        </ul>
      </section>

      <section className="bagian--navy">
        <div className="wadah persoalan">
          <h2 className="judul-2">{t.persoalan.judul}</h2>
          <div className="persoalan__kutipan">
            {t.persoalan.kutipan.map((k) => (
              <p key={k}>“{k}”</p>
            ))}
          </div>
          <div className="persoalan__penutup">
            <p>{t.persoalan.penutup}</p>
            <Tombol href={r.kontak} varian="terang">
              {pesan.layout.cta}
            </Tombol>
          </div>
        </div>
      </section>

      <section className="wadah alasan">
        <div className="alasan__kepala">
          <h2 className="judul-2">{t.alasan.judul}</h2>
          <p className="teks-redup">{t.alasan.pengantar}</p>
        </div>
        <div className="alasan__daftar">
          {t.alasan.butir.map(({ judul, isi }) => (
            <div key={judul}>
              <h3>{judul}</h3>
              <p className="teks-redup">{isi}</p>
            </div>
          ))}
          <PenandaData>{t.alasan.penanda}</PenandaData>
        </div>
      </section>

      <section className="bagian--pasir">
        <div className="wadah pendekatan">
          <div className="pendekatan__kepala">
            <h2 className="judul-2">{t.memulai.judul}</h2>
            <PenandaData>{t.memulai.penanda}</PenandaData>
          </div>
          <div aria-hidden="true" className="pendekatan__garis" />
          <ol className="pendekatan__langkah">
            {t.memulai.langkah.map((l, i) => (
              <li key={l.judul}>
                <span aria-hidden="true" className="pendekatan__nomor">
                  {i + 1}
                </span>
                <h3>{l.judul}</h3>
                <p>{l.isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="judul-insight" className="wadah insight-beranda">
        <div className="insight-beranda__kepala">
          <h2 id="judul-insight" className="judul-2">
            {t.insight.judul}
          </h2>
          <p className="teks-redup">{t.insight.pengantar}</p>
          {insight.length > 0 && (
            <Tombol href={r.insight} varian="teks">
              {pesan.halamanLayananUmum.bacaSemuaInsight}
            </Tombol>
          )}
        </div>
        {insight.length > 0 ? (
          <div className="insight-beranda__daftar">
            {insight.map((doc) => (
              <KartuInsightDoc key={doc.id} insight={doc} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="insight-beranda__kosong">
            <p>{t.insight.kosong}</p>
            <Link href={r.kontak}>{t.insight.kosongTautan}</Link>
          </div>
        )}
      </section>

      {klien.length > 0 && (
        <section aria-labelledby="judul-klien" className="wadah klien">
          <h2 id="judul-klien" className="judul-3">
            {t.klien.judul}
          </h2>
          <ul className="klien__daftar">
            {klien.map((k) => {
              const logo = gambar(k.logo, 'kartu')
              return (
                <li key={k.id}>
                  {logo ? <Image src={logo.src} alt={k.nama} width={160} height={64} /> : <span>{k.nama}</span>}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {testimoni.length > 0 && (
        <section aria-labelledby="judul-testimoni" className="bagian--pasir">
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

      <section className="wadah penutup penutup--bergaris">
        <div className="penutup__teks">
          <h2 className="penutup__judul">{t.penutup.judul}</h2>
          <p className="teks-redup">{t.penutup.isi}</p>
        </div>
        <div className="penutup__aksi">
          <Tombol href={r.kontak} besar>
            {pesan.layout.cta}
          </Tombol>
          <TombolChatWhatsapp locale={locale} nomor={kontak.whatsapp} pesan={kontak.pesanWhatsapp} varian="garis" besar />
        </div>
      </section>
    </>
  )
}
