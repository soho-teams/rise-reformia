/**
 * Mengisi tujuh Insight contoh (scripts/data/insight-demo.ts) ke website yang sedang berjalan,
 * lewat REST API dengan akun Editor atau Admin. Insight yang judulnya sudah ada dilewati,
 * jadi aman dijalankan ulang. Insight contoh diberi tanggal sebelum Insight terbaru yang sudah
 * ada, supaya artikel yang sudah terbit (misalnya HPO) tetap paling atas. Versi Inggris
 * (scripts/data/insight-demo.en.ts) diisi pada Insight yang judul Inggrisnya masih kosong.
 *
 *   SITUS=https://rise-reformia.id EMAIL=... SANDI=... pnpm tsx scripts/isi-insight-demo.ts
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { INSIGHT_DEMO } from './data/insight-demo'
import { INSIGHT_DEMO_EN } from './data/insight-demo.en'

const SITUS = (process.env.SITUS ?? 'http://localhost:3000').replace(/\/+$/, '')
const { EMAIL, SANDI } = process.env
const FOLDER_SAMPUL = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'sampul')

type Node = Record<string, unknown>

const teks = (isi: string): Node => ({
  type: 'text',
  text: isi,
  format: 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})
const blok = (type: string, children: Node[], tambahan: Node = {}): Node => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...tambahan,
})

/** Format sederhana di data Insight menjadi state editor Lexical (paragraf, subjudul, daftar, kutipan). */
function keLexical(isi: string) {
  const children = isi
    .trim()
    .split(/\n\s*\n/)
    .map((bagian): Node => {
      const baris = bagian.split('\n').map((b) => b.trim())
      if (baris[0].startsWith('## '))
        return blok('heading', [teks(baris[0].slice(3))], { tag: 'h2' })
      if (baris[0].startsWith('> '))
        return blok('quote', [teks(baris.map((b) => b.replace(/^> /, '')).join(' '))])
      const bernomor = /^\d+\. /.test(baris[0])
      if (bernomor || baris[0].startsWith('- ')) {
        return blok(
          'list',
          baris.map((b, i) =>
            blok('listitem', [teks(b.replace(/^(\d+\. |- )/, ''))], { value: i + 1 }),
          ),
          { listType: bernomor ? 'number' : 'bullet', tag: bernomor ? 'ol' : 'ul', start: 1 },
        )
      }
      return blok('paragraph', [teks(baris.join(' '))], { textFormat: 0, textStyle: '' })
    })
  return { root: blok('root', children) }
}

async function api<T>(jalur: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.token) headers.set('Authorization', `JWT ${init.token}`)
  const res = await fetch(`${SITUS}${jalur}`, { ...init, headers })
  if (!res.ok)
    throw new Error(`${init.method ?? 'GET'} ${jalur} gagal (${res.status}): ${await res.text()}`)
  return res.json() as Promise<T>
}

async function main() {
  if (!EMAIL || !SANDI)
    throw new Error('Isi EMAIL dan SANDI akun Editor atau Admin di website tujuan.')
  const { token } = await api<{ token: string }>('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: SANDI }),
  })
  const { docs: layanan } = await api<{ docs: { id: number; slug: string }[] }>(
    '/api/layanan?limit=10',
    { token },
  )
  const idLayanan = new Map(layanan.map((l) => [l.slug, l.id]))

  // Insight contoh ditaruh di bawah Insight yang sudah ada: mulai seminggu sebelum yang terbaru.
  const judulDemo = new Set(INSIGHT_DEMO.map((i) => i.judul))
  const { docs: terbaru } = await api<{ docs: { judul: string; tanggalTerbit?: string }[] }>(
    '/api/insight?sort=-tanggalTerbit&limit=20&depth=0&draft=true&locale=id',
    { token },
  )
  const acuan = terbaru.find((d) => d.tanggalTerbit && !judulDemo.has(d.judul))?.tanggalTerbit
  const MINGGU = 7 * 24 * 60 * 60 * 1000
  const mulai = acuan ? new Date(acuan).getTime() - MINGGU : Date.now()

  // Urutan data = urutan tampil; Insight pertama paling baru, sisanya mundur satu minggu.
  for (const [urutan, insight] of INSIGHT_DEMO.entries()) {
    const en = INSIGHT_DEMO_EN[insight.judul]
    if (!en) throw new Error(`Versi Inggris belum ada untuk: ${insight.judul}`)

    const { docs: ada } = await api<{ docs: { id: number }[] }>(
      `/api/insight?where[judul][equals]=${encodeURIComponent(insight.judul)}&draft=true&limit=1&depth=0&locale=id`,
      { token },
    )
    const id =
      ada[0]?.id ??
      (await terbitkanIndonesia(token, insight, idLayanan, new Date(mulai - urutan * MINGGU)))
    if (ada[0]) console.log(`Lewati versi Indonesia (sudah ada): ${insight.judul}`)
    await terbitkanInggris(token, id, en)
  }
}

/** Versi Indonesia: unggah sampul lalu terbitkan Insight. */
async function terbitkanIndonesia(
  token: string,
  insight: (typeof INSIGHT_DEMO)[number],
  idLayanan: Map<string, number>,
  tanggal: Date,
): Promise<number> {
  const form = new FormData()
  const berkas = await readFile(path.join(FOLDER_SAMPUL, insight.sampul.berkas))
  form.append('file', new Blob([berkas], { type: 'image/jpeg' }), insight.sampul.berkas)
  form.append('_payload', JSON.stringify({ alt: insight.sampul.alt }))
  const { doc: media } = await api<{ doc: { id: number } }>('/api/media', {
    method: 'POST',
    body: form,
    token,
  })

  const { doc } = await api<{ doc: { id: number } }>('/api/insight?locale=id', {
    method: 'POST',
    token,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      judul: insight.judul,
      ringkasan: insight.ringkasan,
      kategori: idLayanan.get(insight.kategori),
      sampul: media.id,
      isi: keLexical(insight.isi),
      tanggalTerbit: tanggal.toISOString(),
      _status: 'published',
    }),
  })
  console.log(`Terbit: ${insight.judul}`)
  return doc.id
}

/** Versi Inggris: isi bila judul Inggris masih kosong, lalu terbitkan. */
async function terbitkanInggris(token: string, id: number, en: (typeof INSIGHT_DEMO_EN)[string]) {
  const ada = await api<{ judul?: string | null }>(
    `/api/insight/${id}?draft=true&depth=0&locale=en&fallback-locale=none`,
    {
      token,
    },
  )
  if (ada.judul) return console.log(`Lewati versi Inggris (sudah ada): ${ada.judul}`)
  await api(`/api/insight/${id}?locale=en&fallback-locale=none`, {
    method: 'PATCH',
    token,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      judul: en.judul,
      ringkasan: en.ringkasan,
      isi: keLexical(en.isi),
      _status: 'published',
    }),
  })
  console.log(`Versi Inggris terbit: ${en.judul}`)
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
