import { expect, test } from '@playwright/test'

import { buatInsight, terjemahkanInsight } from './insight'

test.describe('Insight publik', () => {
  test('Insight terbit muncul di daftar dan detail', async ({ page, request }) => {
    const { slug } = await buatInsight(request, 'Menata Alur Persetujuan Pembelian', 'published')

    await page.goto('/insight')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Insight')
    const tautan = page.getByRole('link', { name: 'Menata Alur Persetujuan Pembelian' })
    await expect(tautan).toBeVisible()
    await expect(page.getByRole('main')).toContainText('Konsultasi Bisnis')

    await tautan.click()
    await expect(page).toHaveURL(`/insight/${slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Menata Alur Persetujuan Pembelian')
    await expect(page.getByRole('main')).toContainText('1 menit baca')
    await expect(page.getByRole('main')).toContainText('Satu paragraf isi Insight untuk smoke test.')
    await expect(page).toHaveTitle('Menata Alur Persetujuan Pembelian | Insight RISE')
  })

  test('daftar menampilkan artikel pilihan, saringan, dan kotak ajakan; detail punya tombol bagikan dan artikel terkait', async ({
    page,
    request,
  }) => {
    await buatInsight(request, 'Artikel Terkait Pertama', 'published')
    const utama = await buatInsight(request, 'Artikel Pilihan Editor', 'published', { pilihan: true })

    await page.goto('/insight')
    const main = page.getByRole('main')
    await expect(main.getByText('Artikel pilihan', { exact: true })).toBeVisible()
    await expect(main.getByRole('heading', { level: 2, name: 'Artikel Pilihan Editor' })).toBeVisible()
    // Artikel pilihan tidak diulang di grid terbaru.
    await expect(main.getByRole('link', { name: 'Artikel Pilihan Editor' })).toHaveCount(1)
    await expect(main.getByRole('heading', { name: 'Punya tantangan serupa di organisasi Anda?' })).toBeVisible()

    await page.goto(`/insight/${utama.slug}`)
    await expect(main.getByRole('link', { name: 'Bagikan ke LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/sharing/)
    await expect(main.getByRole('button', { name: 'Salin tautan' })).toBeVisible()
    await expect(main.getByRole('link', { name: 'Diskusi awal gratis' })).toHaveAttribute('href', '/kontak?layanan=konsultasi-bisnis')
    const terkait = page.getByRole('region', { name: 'Artikel terkait' })
    await expect(terkait.getByRole('link', { name: 'Artikel Terkait Pertama' })).toBeVisible()
    await expect(terkait.getByRole('link', { name: 'Artikel Pilihan Editor' })).toHaveCount(0)
  })

  test('Insight EN: hanya yang diterjemahkan tampil di /en/insights, dan tombol bahasa membawa ke padanannya', async ({
    page,
    request,
  }) => {
    const dua = await buatInsight(request, 'Menata Peran Kepala Cabang', 'published')
    const { slug: slugEn } = await terjemahkanInsight(request, dua, 'Organizing Branch Manager Roles')
    const hanyaId = await buatInsight(request, 'Hanya Ada dalam Bahasa Indonesia', 'published')

    await page.goto('/en/insights')
    const main = page.getByRole('main')
    await expect(main.getByRole('link', { name: 'Organizing Branch Manager Roles' }).first()).toBeVisible()
    await expect(main).not.toContainText('Hanya Ada dalam Bahasa Indonesia')

    // Dari detail ID ke padanan EN-nya, lalu kembali.
    await page.goto(`/insight/${dua.slug}`)
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', new RegExp(`/en/insights/${slugEn}$`))
    await page.getByRole('banner').getByRole('navigation', { name: 'Pilih bahasa' }).getByRole('link', { name: /^EN/ }).click()
    await expect(page).toHaveURL(`/en/insights/${slugEn}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Organizing Branch Manager Roles')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    // Insight tanpa versi EN: tidak ada hreflang en, dan tombol bahasa berakhir di daftar EN.
    await page.goto(`/insight/${hanyaId.slug}`)
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(0)
    await page.getByRole('banner').getByRole('navigation', { name: 'Pilih bahasa' }).getByRole('link', { name: /^EN/ }).click()
    await expect(page).toHaveURL('/en/insights')

    const xml = await (await request.get('/sitemap.xml')).text()
    expect(xml).toContain(`/en/insights/${slugEn}</loc>`)
    expect(xml).not.toContain(`/en/insights/${hanyaId.slug}</loc>`)
  })

  test('draf mengembalikan 404 di URL publik', async ({ page, request }) => {
    const { slug } = await buatInsight(request, 'Draf yang Belum Ditinjau', 'draft')

    const res = await page.goto(`/insight/${slug}`)
    expect(res?.status()).toBe(404)
    await page.goto('/insight')
    await expect(page.getByRole('link', { name: 'Draf yang Belum Ditinjau' })).toHaveCount(0)
  })

  test('Insight yang ditarik hilang dari halaman yang sudah di-cache tanpa deploy ulang', async ({ page, request }) => {
    const { id, slug, token } = await buatInsight(request, 'Insight yang Akan Ditarik', 'published')
    expect((await page.goto(`/insight/${slug}`))?.status()).toBe(200)

    const tarik = await request.patch(`/api/insight/${id}`, {
      headers: { Authorization: `JWT ${token}` },
      data: { _status: 'draft' },
    })
    expect(tarik.ok()).toBe(true)

    expect((await page.goto(`/insight/${slug}`))?.status()).toBe(404)
  })

  test('pratinjau draf hanya untuk pengguna yang login', async ({ page, playwright, baseURL }) => {
    const { slug } = await buatInsight(page.request, 'Draf untuk Pratinjau', 'draft')

    const anonim = await playwright.request.newContext({ baseURL })
    expect((await anonim.get(`/next/pratinjau?slug=${slug}`, { maxRedirects: 0 })).status()).toBe(403)
    await anonim.dispose()

    // page.request berbagi cookie sesi dengan halaman, jadi halaman ikut login.
    await page.goto(`/next/pratinjau?slug=${slug}`)
    await expect(page).toHaveURL(`/insight/${slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Draf untuk Pratinjau')
    await expect(page.getByRole('status').filter({ hasText: 'pratinjau draf' })).toBeVisible()

    await page.getByRole('link', { name: 'Keluar dari pratinjau' }).click()
    await expect(page).toHaveURL('/insight')
    expect((await page.goto(`/insight/${slug}`))?.status()).toBe(404)

    // Cookie pratinjau saja tidak cukup: setelah sesi CMS hilang (logout), draf tertutup lagi.
    await page.goto(`/next/pratinjau?slug=${slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Draf untuk Pratinjau')
    await page.context().clearCookies({ name: 'payload-token' })
    expect((await page.goto(`/insight/${slug}`))?.status()).toBe(404)
  })
})
