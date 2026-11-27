import { expect, test } from '@playwright/test'

import { masukAdmin } from './akun'

test.describe('Tentang Kami', () => {
  test('tampil tanpa kartu Konsultan selama bagian Konsultan mati, lalu tampil setelah dinyalakan', async ({
    page,
    request,
  }) => {
    const res = await page.goto('/tentang-kami')
    expect(res?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Human Insight.Business Impact.')
    for (const judul of [
      'Reformia Inspirasi Semesta',
      'Cerita RISE',
      'Visi',
      'Misi',
      'Nilai yang kami pegang',
      'Konsultasi bukan sekadar laporan. Kami bekerja bersama Anda sampai solusinya nyata.',
    ]) {
      await expect(page.getByRole('heading', { name: judul, exact: true })).toBeVisible()
    }
    // Angka pengalaman Klien sama dengan Beranda (global Bagian Opsional).
    await expect(page.getByRole('main')).toContainText('35+ organisasi swasta, BUMN, dan institusi pemerintah')
    // Tanpa profil yang ditampilkan, seluruh bagian Konsultan tidak tampil di produksi.
    const bagianKonsultan = page.getByRole('region', { name: 'Orang-orang di balik RISE' })
    await expect(bagianKonsultan).toHaveCount(0)
    // Build produksi (tanpa SITE_NOINDEX) tidak menampilkan penanda data yang belum ada.
    await expect(page.getByRole('main')).not.toContainText('PERLU DATA')

    const token = await masukAdmin(request)
    const headers = { Authorization: `JWT ${token}` }
    const dibuat = await request.post('/api/konsultan', { headers, data: { nama: 'Ayu Lestari', jabatan: 'Partner', urutan: 1 } })
    expect(dibuat.ok()).toBe(true)
    try {
      expect((await request.post('/api/globals/bagian-opsional', { headers, data: { tampilKonsultan: true } })).ok()).toBe(true)
      await page.reload()
      await expect(bagianKonsultan.getByRole('listitem')).toHaveCount(1)
      await expect(bagianKonsultan).toContainText('Ayu Lestari')
    } finally {
      await request.post('/api/globals/bagian-opsional', { headers, data: { tampilKonsultan: false } })
      await request.delete(`/api/konsultan/${(await dibuat.json()).doc.id}`, { headers })
    }
  })

  test('versi EN memakai copy berbahasa Inggris', async ({ page }) => {
    await page.goto('/en/about-us')
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { name: 'The values we hold' })).toBeVisible()
    await expect(main.getByRole('heading', { name: 'Vision', exact: true })).toBeVisible()
    await expect(main).toContainText('Renewal and Transformation')
    await expect(main.getByRole('heading', { name: 'Why RISE' })).toHaveCount(0)
    await expect(main).toContainText('Why RISE')
  })
})
