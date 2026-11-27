import { expect, test } from '@playwright/test'

test.describe('Form permintaan konsultasi', () => {
  test('kiriman kosong menampilkan error per isian tanpa menghapus isian yang sudah diketik', async ({ page }) => {
    await page.goto('/kontak')
    await page.getByRole('button', { name: 'Kirim permintaan konsultasi' }).click()

    await expect(page.getByRole('alert').filter({ hasText: 'isian yang perlu diperbaiki' })).toContainText('Ada 7 isian yang perlu diperbaiki')
    await expect(page.getByText('Mohon isi nama Anda.')).toBeVisible()
    await expect(page.getByLabel('Nama lengkap')).toHaveAttribute('aria-invalid', 'true')

    await page.getByLabel('Nama lengkap').fill('Sari Wulandari')
    await page.getByLabel('Email').fill('sari@contoh.co.id')
    await page.getByRole('button', { name: 'Kirim permintaan konsultasi' }).click()

    await expect(page.getByRole('alert').filter({ hasText: 'isian yang perlu diperbaiki' })).toContainText('Ada 5 isian yang perlu diperbaiki')
    await expect(page.getByLabel('Nama lengkap')).toHaveValue('Sari Wulandari')
    await expect(page.getByLabel('Email')).toHaveValue('sari@contoh.co.id')
  })

  test('kiriman lengkap menampilkan konfirmasi', async ({ page }) => {
    await page.goto('/kontak')
    await page.getByLabel('Nama lengkap').fill('Sari Wulandari')
    await page.getByLabel('Perusahaan / organisasi').fill('PT Contoh Sejahtera')
    await page.getByLabel('Jabatan').fill('HR Manager')
    await page.getByLabel('Email').fill('sari@contoh.co.id')
    await page.getByLabel('Layanan diminati').selectOption('belum-yakin')
    await page.getByLabel('Ceritakan kebutuhan Anda').fill('Kami ingin menata ulang proses rekrutmen untuk posisi supervisor.')
    await page.getByLabel(/Saya setuju data ini digunakan RISE/).check()
    await page.getByRole('button', { name: 'Kirim permintaan konsultasi' }).click()

    await expect(page.getByRole('status').filter({ hasText: 'Terima kasih' })).toContainText('Terima kasih, permintaan Anda sudah kami terima.')
  })

  test('form di /en/contact berbahasa Inggris, dari validasi hingga konfirmasi', async ({ page }) => {
    await page.goto('/en/contact')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact us to discuss our services')
    await page.getByRole('button', { name: 'Send consultation request' }).click()
    await expect(page.getByRole('alert').filter({ hasText: 'need attention' })).toContainText('7 fields need attention')
    await expect(page.getByText('Please enter your name.')).toBeVisible()

    await page.getByLabel('Full name').fill('Sarah Lim')
    await page.getByLabel('Company / organization').fill('Contoh Pte Ltd')
    await page.getByLabel('Job title').fill('HR Director')
    await page.getByLabel('Email').fill('sarah@contoh.com')
    await page.getByLabel('Service of interest').selectOption('pelatihan-pengembangan')
    await page.getByLabel('Tell us what you need').fill('We would like to design a leadership program for new managers.')
    await page.getByLabel(/I agree that RISE may use this data/).check()
    await page.getByRole('button', { name: 'Send consultation request' }).click()

    const sukses = page.getByRole('status').filter({ hasText: 'Thank you' })
    await expect(sukses).toContainText('Thank you, we have received your request.')
    await expect(sukses.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en')
  })

  test('kartu kontak menampilkan jam layanan sesuai bahasa dan tautan Google Maps', async ({ page }) => {
    await page.goto('/kontak')
    const langsung = page.getByRole('complementary', { name: 'Atau hubungi kami langsung' })
    await expect(langsung).toContainText('Senin–Jumat, 08.00–17.00 WIB')
    await expect(langsung.getByRole('link', { name: 'Buka di Google Maps' })).toHaveAttribute(
      'href',
      /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=.*Bintaro/,
    )

    await page.goto('/en/contact')
    const direct = page.getByRole('complementary', { name: 'Or contact us directly' })
    await expect(direct).toContainText('Monday–Friday, 08:00–17:00 WIB')
    await expect(direct.getByRole('link', { name: 'Open in Google Maps' })).toBeVisible()
  })

  test('Kebijakan Privasi EN menegaskan versi Indonesia yang berlaku', async ({ page }) => {
    const res = await page.goto('/en/privacy-policy')
    expect(res?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy Policy')
    await expect(page.getByRole('note').filter({ hasText: 'Indonesian version prevails' })).toBeVisible()
  })
})
