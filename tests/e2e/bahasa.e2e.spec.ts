import { expect, test } from '@playwright/test'

// Sama dengan bawaan SITE_URL di src/situs/url.ts; CI yang mengisi SITE_URL ikut terbaca di sini.
const SITUS = (process.env.SITE_URL || 'https://rise-reformia.id').replace(/\/+$/, '')

// Pasangan halaman ID dan padanan EN-nya (SOH-352).
const PASANGAN = [
  ['/', '/en'],
  ['/layanan/konsultasi-bisnis', '/en/services/business-consulting'],
  ['/layanan/pelatihan-pengembangan', '/en/services/training-development'],
  ['/insight', '/en/insights'],
  ['/tentang-kami', '/en/about-us'],
  ['/kontak', '/en/contact'],
] as const

test.describe('Bahasa situs (ID dan EN)', () => {
  test('halaman EN memakai lang="en" dan navigasi berbahasa Inggris', async ({ page }) => {
    for (const [, en] of PASANGAN) {
      const res = await page.goto(en)
      expect(res?.status(), en).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    }
    const nav = page.getByRole('banner').getByRole('navigation', { name: 'Main navigation' })
    for (const label of ['Home', 'Insights', 'About Us', 'Contact']) {
      await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible()
    }
    await expect(page.getByRole('banner').getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '/en/contact')
    await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/en/privacy-policy',
    )
  })

  test('tombol bahasa membawa pengunjung ke halaman padanannya', async ({ page }) => {
    for (const [id, en] of PASANGAN) {
      await page.goto(id)
      await expect(page.locator('html')).toHaveAttribute('lang', 'id')
      const pemilih = page.getByRole('banner').getByRole('navigation', { name: 'Pilih bahasa' })
      await expect(pemilih.getByRole('link', { name: /^ID/ })).toHaveAttribute('aria-current', 'true')

      await pemilih.getByRole('link', { name: /^EN/ }).click()
      await expect(page).toHaveURL(en)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')

      await page.getByRole('banner').getByRole('navigation', { name: 'Choose language' }).getByRole('link', { name: /^ID/ }).click()
      await expect(page).toHaveURL(id)
    }
  })

  test('setiap halaman memasang hreflang id, en, dan x-default ke padanannya', async ({ page }) => {
    for (const [id, en] of PASANGAN) {
      const urlId = id === '/' ? SITUS : `${SITUS}${id}`
      for (const [url, kanonis] of [
        [id, urlId],
        [en, `${SITUS}${en}`],
      ]) {
        await page.goto(url)
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', kanonis)
        await expect(page.locator('link[rel="alternate"][hreflang="id"]')).toHaveAttribute('href', urlId)
        await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', `${SITUS}${en}`)
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute('href', urlId)
      }
    }
    await page.goto('/en/contact')
    expect(await page.locator('meta[property="og:locale"]').getAttribute('content')).toBe('en_US')
  })

  test('sitemap memuat halaman EN beserta pasangan hreflang-nya', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text()
    expect(xml).toContain(`<loc>${SITUS}/en/about-us</loc>`)
    expect(xml).toContain(`<loc>${SITUS}/en/services/management-consulting</loc>`)
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${SITUS}/en/about-us" />`)
    expect(xml).toContain(`<xhtml:link rel="alternate" hreflang="id" href="${SITUS}/tentang-kami" />`)
  })

  test('URL EN yang tidak dikenal menampilkan 404 berbahasa Inggris', async ({ page }) => {
    for (const url of ['/en/halaman-tidak-ada', '/en/services/konsultasi-bisnis']) {
      const res = await page.goto(url)
      expect(res?.status(), url).toBe(404)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('We could not find this page.')
    }
    await expect(page.getByRole('main').getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en')
  })
})
