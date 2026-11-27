/**
 * Mengunggah logo Klien (docs/images/clients) ke website yang sedang berjalan lewat REST API dengan
 * akun Admin, lalu membuat entri Klien sesuai urutan di desain Beranda (docs/rise-reformia.pen).
 * Klien yang namanya sudah ada dilewati, jadi aman dijalankan ulang.
 *
 * Skrip ini tidak menyalakan toggle "Tampilkan Klien di Beranda". Nyalakan sendiri di Bagian
 * Opsional setelah RISE mengonfirmasi izin pemakaian logo.
 *
 *   SITUS=https://rise-reformia.vercel.app EMAIL=... SANDI=... pnpm tsx scripts/isi-logo-klien.ts
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SITUS = (process.env.SITUS ?? 'http://localhost:3000').replace(/\/+$/, '')
const { EMAIL, SANDI } = process.env
const FOLDER_LOGO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'images', 'clients')

// Urutan sama dengan dinding logo di desain Beranda.
const KLIEN = [
  { nama: 'BNI', berkas: 'bni.png' },
  { nama: 'BRI', berkas: 'bri.png' },
  { nama: 'Bank Panin', berkas: 'panin.png' },
  { nama: 'Pegadaian', berkas: 'pegadaian.png' },
  { nama: 'Bursa Efek Indonesia', berkas: 'idx.png' },
  { nama: 'Jamkrindo', berkas: 'jamkrindo.png' },
  { nama: 'Asuransi Jasindo', berkas: 'jasindo.png' },
  { nama: 'Tugu Insurance', berkas: 'tugu.png' },
  { nama: 'BPJS Ketenagakerjaan', berkas: 'bpjstk.png' },
  { nama: 'Kereta Api Indonesia', berkas: 'kai.png' },
  { nama: 'Citilink', berkas: 'citilink.png' },
  { nama: 'InJourney', berkas: 'injourney.png' },
  { nama: 'PELNI', berkas: 'pelni.png' },
  { nama: 'LRT Jakarta', berkas: 'lrt.png' },
  { nama: 'Bukit Asam (PTBA)', berkas: 'ptba.png' },
  { nama: 'Daikin', berkas: 'daikin.png' },
]

async function api<T>(jalur: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.token) headers.set('Authorization', `JWT ${init.token}`)
  const res = await fetch(`${SITUS}${jalur}`, { ...init, headers })
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${jalur} gagal (${res.status}): ${await res.text()}`)
  return res.json() as Promise<T>
}

async function main() {
  if (!EMAIL || !SANDI) throw new Error('Isi EMAIL dan SANDI akun Admin di website tujuan.')
  const { token } = await api<{ token: string }>('/api/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: SANDI }),
  })
  const { docs } = await api<{ docs: { nama: string }[] }>('/api/klien?limit=100&depth=0', { token })
  const sudahAda = new Set(docs.map((k) => k.nama))

  for (const [urutan, { nama, berkas }] of KLIEN.entries()) {
    if (sudahAda.has(nama)) {
      console.log(`Lewati (sudah ada): ${nama}`)
      continue
    }
    const form = new FormData()
    form.append('file', new Blob([await readFile(path.join(FOLDER_LOGO, berkas))], { type: 'image/png' }), `logo-${berkas}`)
    form.append('_payload', JSON.stringify({ alt: `Logo ${nama}` }))
    const { doc: media } = await api<{ doc: { id: number } }>('/api/media', { method: 'POST', body: form, token })
    await api('/api/klien', {
      method: 'POST',
      token,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, logo: media.id, urutan: urutan + 1 }),
    })
    console.log(`Ditambahkan: ${nama}`)
  }
  console.log('\nSelesai. Nyalakan "Tampilkan Klien di Beranda" di Bagian Opsional setelah izin logo dikonfirmasi RISE.')
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err)
  process.exit(1)
})
