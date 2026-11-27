import { expect, test } from '@playwright/test'

import { buatInsight } from './insight'

const LAYANAN = {
  'konsultasi-manajemen': 'Konsultasi Manajemen',
  'konsultasi-bisnis': 'Konsultasi Bisnis',
  'psikologi-industri-organisasi': 'Jasa Psikologi Industri & Organisasi',
  'pelatihan-pengembangan': 'Pelatihan & Pengembangan',
} as const

test.describe('Halaman Layanan', () => {
  test('keempat halaman Layanan merespons 200 dan CTA-nya mengisi Layanan di form Kontak', async ({ page }) => {
    for (const [slug, nama] of Object.entries(LAYANAN)) {
      const res = await page.goto(`/layanan/${slug}`)
      expect(res?.status()).toBe(200)
      await expect(page.getByRole('navigation', { name: 'Lokasi halaman' })).toContainText(nama)
      const main = page.getByRole('main')
      for (const cta of ['Diskusi awal gratis', 'Diskusikan bersama RISE', 'Jadwalkan diskusi awal']) {
        await expect(main.getByRole('link', { name: cta })).toHaveAttribute('href', `/kontak?layanan=${slug}`)
      }
      for (const judul of ['Bagaimana RISE bekerja?', 'Pertanyaan yang sering diajukan']) {
        await expect(main.getByRole('heading', { name: judul })).toBeVisible()
      }
      await expect(main).not.toContainText('PERLU DATA')
    }
    expect((await page.goto('/layanan/tidak-ada'))?.status()).toBe(404)
  })

  test('isi khusus tiap Layanan: format pendampingan, jaminan psikolog, dan tema pelatihan', async ({ page }) => {
    await page.goto('/layanan/konsultasi-bisnis')
    await expect(page.getByRole('main')).toContainText('Format pendampingan:')
    await page.goto('/layanan/psikologi-industri-organisasi')
    await expect(page.getByRole('heading', { name: 'Psikolog profesional berlisensi' })).toBeVisible()
    await page.goto('/layanan/pelatihan-pengembangan')
    await expect(page.getByRole('heading', { name: 'Tema pelatihan lainnya' })).toBeVisible()
    await page.goto('/layanan/konsultasi-manajemen')
    await expect(page.getByRole('main')).not.toContainText('Format pendampingan:')
  })

  test('FAQ pertama terbuka, lainnya bisa dibuka dengan keyboard', async ({ page }) => {
    await page.goto('/layanan/konsultasi-manajemen')
    const tanya = (t: string) => page.locator('summary', { hasText: t })
    await expect(page.getByText('Tidak. Layanan ini terbuka bagi berbagai jenis dan skala organisasi')).toBeVisible()
    const jawabanKedua = page.getByText('Tergantung ruang lingkup dan kompleksitas persoalan.')
    await expect(jawabanKedua).toBeHidden()
    await tanya('Berapa lama proses pendampingan berlangsung?').focus()
    await page.keyboard.press('Enter')
    await expect(jawabanKedua).toBeVisible()
  })

  test('halaman Layanan EN memakai slug dan copy berbahasa Inggris', async ({ page }) => {
    await page.goto('/en/services/training-development')
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { level: 1 })).toHaveText('From learning to real change in the workplace.')
    await expect(main.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Training & Development')
    await expect(main.getByRole('link', { name: 'Free initial discussion' })).toHaveAttribute(
      'href',
      '/en/contact?layanan=pelatihan-pengembangan',
    )
    await expect(main.getByRole('heading', { name: 'How does RISE work?' })).toBeVisible()
  })

  test('slug lama Training & Pengembangan dialihkan permanen ke slug baru', async ({ request }) => {
    const res = await request.get('/layanan/training-pengembangan', { maxRedirects: 0 })
    expect(res.status()).toBe(308)
    expect(res.headers().location).toBe('/layanan/pelatihan-pengembangan')
  })

  test('daftar Insight bisa disaring per Kategori Insight', async ({ page, request }) => {
    // buatInsight memakai Kategori Insight Konsultasi Bisnis.
    await buatInsight(request, 'Mendelegasikan Keputusan Tanpa Kehilangan Kendali', 'published')
    const judul = page.getByRole('link', { name: 'Mendelegasikan Keputusan Tanpa Kehilangan Kendali' })

    await page.goto('/insight?kategori=konsultasi-manajemen')
    await expect(judul).toHaveCount(0)
    const filter = page.getByRole('navigation', { name: 'Saring menurut Kategori Insight' })
    await expect(filter.getByRole('link', { name: 'Konsultasi Manajemen' })).toHaveAttribute('aria-current', 'page')

    await filter.getByRole('link', { name: 'Konsultasi Bisnis' }).click()
    await expect(page).toHaveURL('/insight?kategori=konsultasi-bisnis')
    await expect(judul).toBeVisible()
    expect((await page.goto('/insight?kategori=bukan-layanan'))?.status()).toBe(404)
  })
})
