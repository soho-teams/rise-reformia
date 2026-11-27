/**
 * Mengisi artikel Insight "Membangun High Performance Organization" dari desain
 * (scripts/data/insight-hpo.ts) ke website yang sedang berjalan, lewat REST API dengan akun
 * Editor atau Admin. Aman dijalankan ulang: setiap bagian hanya diisi bila belum ada.
 *
 * 1. Versi Indonesia, terbit sebagai Artikel Pilihan (SOH-358).
 * 2. Versi ponsel diagram Indonesia (SOH-359).
 * 3. Versi Inggris beserta diagram Inggrisnya (SOH-361). Teks yang sudah diisi tim RISE di
 *    admin tidak ditimpa.
 *
 *   SITUS=https://rise-reformia.vercel.app EMAIL=... SANDI=... pnpm tsx scripts/isi-insight-hpo.ts
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { INSIGHT_HPO as ID, INSIGHT_HPO_EN as EN } from './data/insight-hpo'

const SITUS = (process.env.SITUS ?? 'http://localhost:3000').replace(/\/+$/, '')
const { EMAIL, SANDI } = process.env
const FOLDER_GAMBAR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'sampul')

type Node = Record<string, unknown>
type Artikel = Pick<typeof ID, 'isi' | 'diagram'>
type Diagram = { berkas: string; berkasPonsel: string; alt: string }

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
function keLexical(artikel: Artikel, idDiagram: number) {
  const children = artikel.isi.flatMap((bagian): Node[] => {
    if (typeof bagian === 'string') return [paragraf([teks(bagian)])]
    if ('kutipan' in bagian) {
      return [blok('quote', [teks(bagian.kutipan), { type: 'linebreak', version: 1 }, teks(bagian.sumber, 2)])]
    }
    return [
      { type: 'upload', version: 3, format: '', id: crypto.randomUUID().replace(/-/g, '').slice(0, 24), fields: null, relationTo: 'media', value: idDiagram },
      paragraf([teks(artikel.diagram.keterangan, 2)]),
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

const json = (token: string, method: string, body: unknown) => ({
  method,
  token,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

async function unggah(token: string, berkas: string, alt: string, tipe: string) {
  const form = new FormData()
  form.append('file', new Blob([await readFile(path.join(FOLDER_GAMBAR, berkas))], { type: tipe }), berkas)
  form.append('_payload', JSON.stringify({ alt }))
  const { doc } = await api<{ doc: { id: number } }>('/api/media', { method: 'POST', body: form, token })
  return doc.id
}

/** Unggah diagram versi ponsel dan pasang sebagai Versi ponsel gambar diagram `idDiagram`. */
async function pasangVersiPonsel(token: string, idDiagram: number, diagram: Diagram) {
  const ponsel = await unggah(token, diagram.berkasPonsel, diagram.alt, 'image/png')
  await api(`/api/media/${idDiagram}`, json(token, 'PATCH', { versiPonsel: ponsel }))
}

/** Unggah diagram beserta versi ponselnya; hasilnya id gambar diagram. */
async function unggahDiagram(token: string, diagram: Diagram) {
  const id = await unggah(token, diagram.berkas, diagram.alt, 'image/png')
  await pasangVersiPonsel(token, id, diagram)
  return id
}

type DokInsight = { id: number; judul?: string | null; isi?: { root: { children: Node[] } } | null }

/** Versi Indonesia: buat bila belum ada; bila sudah ada, lengkapi versi ponsel diagramnya. */
async function versiIndonesia(token: string): Promise<number> {
  const { docs } = await api<{ docs: DokInsight[] }>(
    `/api/insight?where[judul][equals]=${encodeURIComponent(ID.judul)}&draft=true&limit=1&depth=0&locale=id`,
    { token },
  )
  const ada = docs[0]
  if (ada) {
    const diagram = ada.isi?.root.children.find((n) => n.type === 'upload')?.value
    if (typeof diagram === 'number') {
      const { versiPonsel } = await api<{ versiPonsel: number | null }>(`/api/media/${diagram}?depth=0`, { token })
      if (!versiPonsel) {
        await pasangVersiPonsel(token, diagram, ID.diagram)
        console.log('Versi ponsel diagram Indonesia ditambahkan.')
      }
    }
    console.log(`Lewati versi Indonesia (sudah ada): ${ID.judul}`)
    return ada.id
  }

  const { docs: layanan } = await api<{ docs: { id: number; slug: string }[] }>('/api/layanan?limit=10&locale=id', { token })
  const kategori = layanan.find((l) => l.slug === ID.kategori)?.id
  if (!kategori) throw new Error(`Layanan ${ID.kategori} tidak ditemukan.`)

  const sampul = await unggah(token, ID.sampul.berkas, ID.sampul.alt, 'image/jpeg')
  const diagram = await unggahDiagram(token, ID.diagram)
  const { doc } = await api<{ doc: { id: number } }>(
    '/api/insight?locale=id',
    json(token, 'POST', {
      judul: ID.judul,
      ringkasan: ID.ringkasan,
      kategori,
      sampul,
      isi: keLexical(ID, diagram),
      referensi: ID.referensi,
      ajakan: ID.ajakan,
      pilihan: true,
      tanggalTerbit: new Date().toISOString(),
      _status: 'published',
    }),
  )
  console.log(`Terbit sebagai Artikel Pilihan: ${ID.judul}`)
  return doc.id
}

/** Versi Inggris: isi bila judul Inggris masih kosong, lalu terbitkan. */
async function versiInggris(token: string, id: number) {
  const ada = await api<DokInsight>(`/api/insight/${id}?draft=true&depth=0&locale=en&fallback-locale=none`, { token })
  if (ada.judul) return console.log(`Lewati versi Inggris (sudah ada): ${ada.judul}`)

  const diagram = await unggahDiagram(token, EN.diagram)
  await api(
    `/api/insight/${id}?locale=en&fallback-locale=none`,
    json(token, 'PATCH', {
      judul: EN.judul,
      ringkasan: EN.ringkasan,
      isi: keLexical(EN, diagram),
      referensi: EN.referensi,
      ajakan: EN.ajakan,
      _status: 'published',
    }),
  )
  console.log(`Versi Inggris terbit: ${EN.judul}`)
}

async function main() {
  if (!EMAIL || !SANDI) throw new Error('Isi EMAIL dan SANDI akun Editor atau Admin di website tujuan.')
  const { token } = await api<{ token: string }>('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: SANDI }),
  })
  const id = await versiIndonesia(token)
  await versiInggris(token, id)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
