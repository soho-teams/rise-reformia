/**
 * Mengisi artikel Insight "Membangun High Performance Organization" dari desain
 * (scripts/data/insight-hpo.ts) ke website yang sedang berjalan, lewat REST API dengan akun
 * Editor atau Admin. Artikel terbit sebagai Artikel Pilihan. Bila judulnya sudah ada, skrip
 * berhenti tanpa mengubah apa pun, jadi aman dijalankan ulang.
 *
 *   SITUS=https://rise-reformia.vercel.app EMAIL=... SANDI=... pnpm tsx scripts/isi-insight-hpo.ts
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { INSIGHT_HPO as A } from './data/insight-hpo'

const SITUS = (process.env.SITUS ?? 'http://localhost:3000').replace(/\/+$/, '')
const { EMAIL, SANDI } = process.env
const FOLDER_GAMBAR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'sampul')

type Node = Record<string, unknown>

// Format teks Lexical: 0 biasa, 2 miring.
const teks = (isi: string, format = 0): Node => ({ type: 'text', text: isi, format, style: '', mode: 'normal', detail: 0, version: 1 })
const blok = (type: string, children: Node[], tambahan: Node = {}): Node => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...tambahan,
})
const paragraf = (children: Node[]): Node => blok('paragraph', children, { textFormat: 0, textStyle: '' })

/**
 * Isi artikel menjadi state editor Lexical. Kutipan: teks kutipan, baris baru, lalu sumber miring
 * (CSS menampilkannya kecil di bawah kutipan). Diagram: node upload, diikuti paragraf miring
 * sebagai keterangan gambar.
 */
function keLexical(idDiagram: number) {
  const children = A.isi.flatMap((bagian): Node[] => {
    if (typeof bagian === 'string') return [paragraf([teks(bagian)])]
    if ('kutipan' in bagian) {
      return [blok('quote', [teks(bagian.kutipan), { type: 'linebreak', version: 1 }, teks(bagian.sumber, 2)])]
    }
    return [
      { type: 'upload', version: 3, format: '', id: crypto.randomUUID().replace(/-/g, '').slice(0, 24), fields: null, relationTo: 'media', value: idDiagram },
      paragraf([teks(A.diagram.keterangan, 2)]),
    ]
  })
  return { root: blok('root', children) }
}

async function api<T>(jalur: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.token) headers.set('Authorization', `JWT ${init.token}`)
  const res = await fetch(`${SITUS}${jalur}`, { ...init, headers })
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${jalur} gagal (${res.status}): ${await res.text()}`)
  return res.json() as Promise<T>
}

async function unggah(token: string, berkas: string, alt: string, tipe: string) {
  const form = new FormData()
  form.append('file', new Blob([await readFile(path.join(FOLDER_GAMBAR, berkas))], { type: tipe }), berkas)
  form.append('_payload', JSON.stringify({ alt }))
  const { doc } = await api<{ doc: { id: number } }>('/api/media', { method: 'POST', body: form, token })
  return doc.id
}

async function main() {
  if (!EMAIL || !SANDI) throw new Error('Isi EMAIL dan SANDI akun Editor atau Admin di website tujuan.')
  const { token } = await api<{ token: string }>('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: SANDI }),
  })

  const sudahAda = await api<{ totalDocs: number }>(
    `/api/insight?where[judul][equals]=${encodeURIComponent(A.judul)}&draft=true&limit=1`,
    { token },
  )
  if (sudahAda.totalDocs > 0) {
    console.log(`Lewati (sudah ada): ${A.judul}`)
    return
  }

  const { docs: layanan } = await api<{ docs: { id: number; slug: string }[] }>('/api/layanan?limit=10', { token })
  const kategori = layanan.find((l) => l.slug === A.kategori)?.id
  if (!kategori) throw new Error(`Layanan ${A.kategori} tidak ditemukan.`)

  const sampul = await unggah(token, A.sampul.berkas, A.sampul.alt, 'image/jpeg')
  const diagram = await unggah(token, A.diagram.berkas, A.diagram.alt, 'image/png')

  await api('/api/insight', {
    method: 'POST',
    token,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      judul: A.judul,
      ringkasan: A.ringkasan,
      kategori,
      sampul,
      isi: keLexical(diagram),
      referensi: A.referensi,
      ajakan: A.ajakan,
      pilihan: true,
      tanggalTerbit: new Date().toISOString(),
      _status: 'published',
    }),
  })
  console.log(`Terbit sebagai Artikel Pilihan: ${A.judul}`)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
