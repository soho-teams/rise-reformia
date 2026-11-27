'use client'

import { Check, MessageCircle, Send } from 'lucide-react'
import Link from 'next/link'
import { useActionState, useEffect, useRef, useState } from 'react'

import { Centang, Isian } from '@/components/Isian'
import { getMessagesUmum, type Locale, type MessagesUmum } from '@/i18n/klien'
import { rute } from '@/situs/rute'
import { FIELD_HONEYPOT, LAYANAN_LEAD, type FieldLead, type LayananLead } from '@/lead/periksa'
import { kirimLead, type StateFormLead } from './actions'

const AWAL: StateFormLead = { status: 'awal', errors: {}, nilai: {}, percobaan: 0 }

type PropsTeks = {
  nama: Exclude<FieldLead, 'layanan' | 'pesan' | 'persetujuan'>
  tipe?: 'text' | 'email' | 'tel'
  autoComplete: string
  opsional?: boolean
  bantuan?: string
  state: StateFormLead
  t: MessagesUmum['lead']
}

function IsianTeks({ nama, tipe = 'text', autoComplete, opsional, bantuan, state, t }: PropsTeks) {
  return (
    <Isian
      id={`f-${nama}`}
      label={t.label[nama]}
      penanda={opsional ? t.label.opsional : undefined}
      bantuan={bantuan}
      error={state.errors[nama]}
    >
      {(kontrol) => (
        <input
          {...kontrol}
          name={nama}
          type={tipe}
          autoComplete={autoComplete}
          placeholder={t.placeholder[nama]}
          defaultValue={state.nilai[nama] ?? ''}
        />
      )}
    </Isian>
  )
}

type PropsForm = {
  locale: Locale
  /** Slug Layanan dari `?layanan=` (CTA halaman Layanan), langsung terpilih di isian Layanan diminati. */
  layananAwal?: LayananLead
  /** Tautan wa.me dari Pengaturan Situs; tanpa nomor, tombol WhatsApp di panel sukses tidak tampil. */
  tautanWhatsapp?: string
  /** Staging menampilkan penanda data yang belum dikirim RISE (lihat PenandaData). */
  tampilkanPenanda?: boolean
}

export function FormLead({ locale, layananAwal, tautanWhatsapp, tampilkanPenanda }: PropsForm) {
  const t = getMessagesUmum(locale).lead
  const r = rute(locale)
  const [state, aksi, mengirim] = useActionState(kirimLead, {
    ...AWAL,
    nilai: layananAwal ? { layanan: layananAwal } : {},
  })
  const [offline, setOffline] = useState(false)
  const panelSukses = useRef<HTMLDivElement>(null)

  // Panel sukses lebih pendek dari form, jadi tanpa ini pengunjung tertinggal di bawahnya.
  useEffect(() => {
    if (state.status !== 'sukses') return
    panelSukses.current?.scrollIntoView({ block: 'start' })
    panelSukses.current?.focus({ preventScroll: true })
  }, [state.status])

  // Panel terima kasih menggantikan kartu form; kartu kontak di sampingnya tetap tampil.
  if (state.status === 'sukses') {
    return (
      <div ref={panelSukses} tabIndex={-1} role="status" className="kartu-form panel-sukses">
        <span aria-hidden="true" className="panel-sukses__ikon">
          <span>
            <Check size={28} />
          </span>
        </span>
        <div className="panel-sukses__teks">
          <p className="judul-sukses">{t.sukses.judul}</p>
          <p>{t.sukses.isi}</p>
          {tampilkanPenanda && <p className="penanda-data">[{t.sukses.penandaWaktu}]</p>}
        </div>
        {tautanWhatsapp && (
          <>
            <hr />
            <p className="teks-redup">{t.sukses.penutup}</p>
          </>
        )}
        <div className="panel-sukses__aksi">
          {tautanWhatsapp && (
            <a href={tautanWhatsapp} className="tombol tombol--aksen" rel="noopener" target="_blank">
              <MessageCircle size={18} aria-hidden="true" />
              {t.sukses.tombolWhatsapp}
            </a>
          )}
          <Link href={r.beranda} className="tombol tombol--garis">
            {t.sukses.kembali}
          </Link>
        </div>
      </div>
    )
  }

  const jumlahError = Object.keys(state.errors).length
  const err = state.errors

  return (
    // key memaksa form dipasang ulang dengan isian terakhir setelah setiap kiriman.
    <form
      key={state.percobaan}
      action={aksi}
      noValidate
      aria-labelledby="judul-form"
      className="kartu-form form-lead"
      onSubmit={(e) => {
        // Tanpa koneksi, server action gagal tanpa pesan; isian tetap utuh dan pengunjung diberi tahu.
        const putus = !navigator.onLine
        setOffline(putus)
        if (putus) e.preventDefault()
      }}
    >
      <div className="form-lead__kepala">
        <h2 id="judul-form">{t.judulForm}</h2>
        <p className="teks-redup">{t.pengantar}</p>
      </div>

      {jumlahError > 0 && (
        <div role="alert" className="ringkasan-error">
          {t.error.ringkasan(jumlahError)}
        </div>
      )}
      {offline && (
        <div role="alert" className="ringkasan-error">
          {t.error.offline}
        </div>
      )}
      {state.pesan && (
        <div role="alert" className="ringkasan-error">
          {state.pesan}
        </div>
      )}

      <div className="grid-isian">
        <IsianTeks nama="nama" autoComplete="name" state={state} t={t} />
        <IsianTeks nama="perusahaan" autoComplete="organization" state={state} t={t} />
        <IsianTeks nama="jabatan" autoComplete="organization-title" state={state} t={t} />
        <IsianTeks nama="email" tipe="email" autoComplete="email" state={state} t={t} />
        <IsianTeks nama="telepon" tipe="tel" autoComplete="tel" opsional state={state} t={t} />
        <Isian id="f-layanan" label={t.label.layanan} error={err.layanan}>
          {(kontrol) => (
            <select {...kontrol} name="layanan" defaultValue={state.nilai.layanan ?? ''}>
              <option value="">{t.label.pilihLayanan}</option>
              {LAYANAN_LEAD.map((slug) => (
                <option key={slug} value={slug}>
                  {t.layanan[slug]}
                </option>
              ))}
            </select>
          )}
        </Isian>
      </div>

      <Isian id="f-pesan" label={t.label.pesan} error={err.pesan}>
        {(kontrol) => (
          <textarea {...kontrol} name="pesan" rows={5} placeholder={t.placeholder.pesan} defaultValue={state.nilai.pesan ?? ''} />
        )}
      </Isian>

      <Centang
        id="f-persetujuan"
        name="persetujuan"
        label={
          <>
            {t.persetujuan.awal}
            <Link href={r.kebijakanPrivasi}>{t.persetujuan.tautan}</Link>
            {t.persetujuan.akhir}
          </>
        }
        error={err.persetujuan}
        defaultChecked={state.nilai.persetujuan === 'on'}
      />

      {/* Honeypot: tersembunyi dari pengunjung dan pembaca layar, hanya diisi bot. */}
      <div aria-hidden="true" className="honeypot">
        <label htmlFor="f-situs">{t.labelHoneypot}</label>
        <input id="f-situs" name={FIELD_HONEYPOT} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {/* Bahasa halaman, dicatat di Lead dan menentukan bahasa pesan error dari server. */}
      <input type="hidden" name="bahasa" value={locale} />

      <button type="submit" disabled={mengirim} className="tombol tombol--aksen tombol--besar form-lead__kirim">
        {mengirim ? t.tombol.mengirim : t.tombol.kirim}
        <Send size={18} aria-hidden="true" />
      </button>
    </form>
  )
}
