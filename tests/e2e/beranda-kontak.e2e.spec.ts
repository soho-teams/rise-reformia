import { expect, test } from '@playwright/test'

test.describe('Beranda, Kontak, dan Kebijakan Privasi', () => {
  test('Beranda menampilkan bagian utama sesuai desain, tanpa bagian Insight', async ({ page }) => {
    expect((await page.goto('/'))?.status()).toBe(200)
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { level: 1 })).toContainText(
      'Pertumbuhan bisnis yang berkelanjutan berawal dari organisasi yang tertata',
    )
    for (const judul of [
      'Empat layanan, satu mitra untuk setiap tantangan organisasi.',
      'Tantangan yang sering kami temui di lapangan.',
      'Konsultasi bukan sekadar laporan. Kami bekerja bersama Anda sampai solusinya nyata.',
      'Dipercaya organisasi lintas sektor.',
      'Wujudkan perubahan bersama RISE',
      'Awali langkah Anda bersama RISE',
    ]) {
      await expect(main.getByRole('heading', { name: judul })).toBeVisible()
    }
    await expect(main.getByRole('heading', { name: /Insight/ })).toHaveCount(0)

    // Angka dan sektor pengalaman Klien dari Bagian Opsional (diisi migrasi).
    await expect(main.getByText('35+').first()).toBeVisible()
    const sektor = main.getByRole('list', { name: 'Jumlah organisasi per sektor' })
    // Angka sektor menghitung naik dari 0 saat terlihat (AngkaNaik), jadi gulir ke sana dulu.
    await sektor.scrollIntoViewIfNeeded()
    await expect(sektor.getByRole('listitem')).toHaveCount(5)
    await expect(sektor).toContainText('Perbankan & Keuangan14')
    // Logo Klien dan testimoni mengikuti Bagian Opsional, yang mati secara bawaan.
    await expect(main.getByRole('list', { name: 'Sebagian organisasi yang pernah didampingi' })).toHaveCount(0)
    await expect(main.getByRole('heading', { name: 'Kata Klien kami' })).toHaveCount(0)
    await expect(main).not.toContainText('PERLU DATA')

    for (const cta of ['Diskusi awal gratis', 'Ceritakan situasi Anda', 'Jadwalkan diskusi awal']) {
      await expect(main.getByRole('link', { name: cta })).toHaveAttribute('href', '/kontak')
    }
  })

  test('tab Layanan di Beranda berganti dengan klik dan keyboard', async ({ page }) => {
    await page.goto('/')
    const daftar = page.getByRole('tablist', { name: 'Pilih layanan' })
    const tab = (nama: string) => daftar.getByRole('tab', { name: nama })
    const panel = page.getByRole('tabpanel')

    await expect(daftar.getByRole('tab')).toHaveCount(4)
    await expect(tab('Konsultasi Manajemen')).toHaveAttribute('aria-selected', 'true')
    await expect(panel).toHaveCount(1)
    await expect(panel).toContainText('Menyatukan arah, menggerakkan organisasi.')
    await expect(panel.getByRole('link', { name: 'Lihat detail layanan' })).toHaveAttribute(
      'href',
      '/layanan/konsultasi-manajemen',
    )

    await tab('Konsultasi Bisnis').click()
    await expect(tab('Konsultasi Bisnis')).toHaveAttribute('aria-selected', 'true')
    await expect(panel).toContainText('Model Bisnis & Pasar')
    await expect(panel.getByRole('link', { name: 'Lihat detail layanan' })).toHaveAttribute('href', '/layanan/konsultasi-bisnis')

    await page.keyboard.press('ArrowDown')
    await expect(tab('Jasa Psikologi Industri & Organisasi')).toBeFocused()
    await expect(panel).toContainText('Keputusan SDM yang lebih objektif dan berbasis data.')
    await page.keyboard.press('End')
    await expect(tab('Pelatihan & Pengembangan')).toHaveAttribute('aria-selected', 'true')
    await page.keyboard.press('ArrowDown')
    await expect(tab('Konsultasi Manajemen')).toHaveAttribute('aria-selected', 'true')
  })

  test('Beranda EN memakai copy berbahasa Inggris dan sektor terjemahan', async ({ page }) => {
    await page.goto('/en')
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { level: 1 })).toContainText('Sustainable business growth starts')
    await expect(main.getByRole('tab', { name: 'Management Consulting' })).toHaveAttribute('aria-selected', 'true')
    await expect(main.getByRole('tabpanel').getByRole('link', { name: 'View service details' })).toHaveAttribute(
      'href',
      '/en/services/management-consulting',
    )
    await expect(main.getByRole('list', { name: 'Number of organizations by sector' })).toContainText('Banking & Finance')
    await expect(main.getByRole('link', { name: 'Free initial discussion' })).toHaveAttribute('href', '/en/contact')
  })

  test('dari CTA Beranda ke form Kontak hingga konfirmasi', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('main').getByRole('link', { name: 'Diskusi awal gratis' }).click()
    await expect(page).toHaveURL('/kontak')

    await page.getByLabel('Nama lengkap').fill('Budi Santoso')
    await page.getByLabel('Perusahaan / organisasi').fill('CV Maju Bersama')
    await page.getByLabel('Jabatan').fill('Owner')
    await page.getByLabel('Email').fill('budi@majubersama.co.id')
    await page.getByLabel('Layanan diminati').selectOption('konsultasi-bisnis')
    await page.getByLabel('Ceritakan kebutuhan Anda').fill('Kami ingin mulai mendelegasikan keputusan harian ke kepala toko.')
    await page.getByLabel(/Saya setuju data ini digunakan RISE/).check()
    await page.getByRole('button', { name: 'Kirim permintaan konsultasi' }).click()

    const sukses = page.getByRole('status').filter({ hasText: 'Terima kasih' })
    await expect(sukses).toContainText('Terima kasih, permintaan Anda sudah kami terima.')
    await expect(sukses.getByRole('link', { name: 'Kembali ke Beranda' })).toHaveAttribute('href', '/')
    await expect(sukses).not.toContainText('PERLU DATA')
  })

  test('form Kontak menerima Layanan dari CTA, menampilkan kontak langsung, dan menautkan Kebijakan Privasi', async ({
    page,
  }) => {
    await page.goto('/kontak?layanan=psikologi-industri-organisasi')
    await expect(page.getByLabel('Layanan diminati')).toHaveValue('psikologi-industri-organisasi')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/kontak$/)

    const langsung = page.getByRole('complementary', { name: 'Atau hubungi kami langsung' })
    await expect(langsung).toContainText('business@rise-reformia.id')
    await expect(langsung).toContainText('021 7362 639')

    await page.getByRole('form', { name: 'Formulir konsultasi' }).getByRole('link', { name: 'Kebijakan Privasi' }).click()
    await expect(page).toHaveURL('/kebijakan-privasi')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kebijakan Privasi')
    // Teks final (disetujui RISE): tanpa catatan draf dan tanpa penanda data.
    await expect(page.getByRole('main')).not.toContainText('DRAF')
    await expect(page.getByRole('main')).not.toContainText('PERLU DATA')
    await expect(page.getByRole('main')).toContainText('PT Reformia Inspirasi Semesta')
  })

  test('Kebijakan Privasi merespons 200 dan ditautkan dari footer', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('contentinfo').getByRole('link', { name: 'Kebijakan Privasi' }).click()
    await expect(page).toHaveURL('/kebijakan-privasi')
    expect((await page.goto('/kebijakan-privasi'))?.status()).toBe(200)
  })
})
