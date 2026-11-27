import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'

import { daftarInsightTerbit, insightPilihan, insightTerkait, padananSlugInsight, semuaInsightTerbit } from '@/insight/data'
import type { Insight } from '@/payload-types'
import { isiTeks } from '../helpers/lexical'
import { getTestPayload, kosongkanInsight } from '../helpers/payload'

let payload: Payload
const kategori: Record<string, number> = {}

/** Insight terbit berbahasa Indonesia; `tanggal` mengatur urutan terbaru. */
async function terbit(judul: string, { slugLayanan = 'konsultasi-manajemen', tanggal = '2026-11-01', pilihan = false } = {}) {
  return payload.create({
    collection: 'insight',
    locale: 'id',
    data: {
      judul,
      ringkasan: `Ringkasan ${judul}`,
      isi: isiTeks(`Isi ${judul}`),
      kategori: kategori[slugLayanan],
      pilihan,
      tanggalTerbit: `${tanggal}T08:00:00.000Z`,
      _status: 'published',
    },
  })
}

/** Menambahkan versi bahasa Inggris ke Insight yang sudah ada. */
const terjemahkan = (doc: Insight, judul: string) =>
  payload.update({
    collection: 'insight',
    id: doc.id,
    locale: 'en',
    data: { judul, ringkasan: `Summary ${judul}`, isi: isiTeks(`Body ${judul}`), _status: 'published' },
  })

describe('Insight dua bahasa', () => {
  beforeAll(async () => {
    payload = await getTestPayload()
    const { docs } = await payload.find({ collection: 'layanan', limit: 10 })
    for (const l of docs) kategori[l.slug] = l.id
  })

  beforeEach(async () => {
    await kosongkanInsight(payload)
  })

  it('situs EN hanya menampilkan Insight yang punya versi Inggris, tanpa fallback ke teks Indonesia', async () => {
    const hanyaId = await terbit('Hanya Bahasa Indonesia', { tanggal: '2026-11-03' })
    const duaBahasa = await terbit('Dua Bahasa', { tanggal: '2026-11-02' })
    await terjemahkan(duaBahasa, 'Two Languages')

    const id = await daftarInsightTerbit('id', { halaman: 1 })
    const en = await daftarInsightTerbit('en', { halaman: 1 })

    expect(id.docs.map((d) => d.judul)).toEqual(['Hanya Bahasa Indonesia', 'Dua Bahasa'])
    expect(en.docs.map((d) => d.judul)).toEqual(['Two Languages'])
    expect(en.docs[0].slug).toBe('two-languages')
    expect(en.docs.some((d) => d.id === hanyaId.id)).toBe(false)
  })

  it('slug dibuat per bahasa dan padanannya bisa dicari dari bahasa lain', async () => {
    const doc = await terbit('Membangun Organisasi Unggul')
    await terjemahkan(doc, 'Building a High Performing Organization')
    const belumDiterjemahkan = await terbit('Belum Diterjemahkan')

    expect(await padananSlugInsight('en', 'membangun-organisasi-unggul')).toBe('building-a-high-performing-organization')
    expect(await padananSlugInsight('id', 'building-a-high-performing-organization')).toBe('membangun-organisasi-unggul')
    expect(await padananSlugInsight('en', belumDiterjemahkan.slug!)).toBeNull()
    expect(await padananSlugInsight('en', 'tidak-ada-sama-sekali')).toBeUndefined()

    const sitemap = await semuaInsightTerbit()
    expect(sitemap.map((d) => d.slug)).toEqual(
      expect.arrayContaining([
        { id: 'membangun-organisasi-unggul', en: 'building-a-high-performing-organization' },
        { id: 'belum-diterjemahkan' },
      ]),
    )
  })

  it('artikel pilihan memakai yang dicentang Pilihan, atau Insight terbaru bila tidak ada', async () => {
    await terbit('Terbaru', { tanggal: '2026-11-05' })
    expect((await insightPilihan('id'))?.judul).toBe('Terbaru')

    await terbit('Pilihan Editor', { tanggal: '2026-10-01', pilihan: true })
    expect((await insightPilihan('id'))?.judul).toBe('Pilihan Editor')
    // Pilihan dikeluarkan dari grid supaya tidak tampil dua kali.
    const pilihan = await insightPilihan('id')
    const grid = await daftarInsightTerbit('id', { halaman: 1, kecuali: pilihan?.id })
    expect(grid.docs.map((d) => d.judul)).toEqual(['Terbaru'])
  })

  it('artikel terkait hanya dari Kategori Insight yang sama, tanpa artikel itu sendiri', async () => {
    const utama = await terbit('Utama', { tanggal: '2026-11-05' })
    await terbit('Sekategori Satu', { tanggal: '2026-11-04' })
    await terbit('Sekategori Dua', { tanggal: '2026-11-03' })
    await terbit('Kategori Lain', { slugLayanan: 'konsultasi-bisnis', tanggal: '2026-11-06' })

    const terkait = await insightTerkait('id', kategori['konsultasi-manajemen'], utama.id)

    expect(terkait.map((d) => d.judul)).toEqual(['Sekategori Satu', 'Sekategori Dua'])
    expect(await insightTerkait('en', kategori['konsultasi-manajemen'], utama.id)).toEqual([])
  })
})
