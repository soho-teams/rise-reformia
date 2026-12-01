import { expect, test } from '@playwright/test'

import { masukAdmin } from './akun'

type Request = Parameters<typeof masukAdmin>[0]

const ubahPengaturan = async (request: Request, data: Record<string, unknown>) => {
  const token = await masukAdmin(request)
  const res = await request.post('/api/globals/pengaturan-situs', {
    headers: { Authorization: `JWT ${token}` },
    data,
  })
  expect(res.ok()).toBe(true)
}

test.describe('WhatsApp dan tombol kembali ke atas', () => {
  let semula: Record<string, unknown> = {}

  test.beforeAll(async ({ request }) => {
    const token = await masukAdmin(request)
    const { whatsapp, pesanWhatsapp } = await (
      await request.get('/api/globals/pengaturan-situs', {
        headers: { Authorization: `JWT ${token}` },
      })
    ).json()
    semula = { whatsapp, pesanWhatsapp }
    // Mulai dari keadaan tanpa nomor, apa pun isi database uji sebelumnya.
    await ubahPengaturan(request, { whatsapp: null })
  })

  test.afterAll(async ({ request }) => {
    await ubahPengaturan(request, semula)
  })

  test('tanpa nomor WhatsApp, tombol dan kartu WhatsApp tidak tampil dan teks tidak menyebut WhatsApp', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveCount(0)
    // Tanpa tombol WhatsApp mengambang, tombol kembali ke atas menempati pojok kanan bawah.
    await page.mouse.wheel(0, 2500)
    const keAtas = page.getByRole('button', { name: 'Kembali ke atas' })
    await expect(keAtas).toHaveCSS('transform', 'none')
    const kotak = await keAtas.boundingBox()
    const layar = page.viewportSize()
    expect(layar!.height - (kotak!.y + kotak!.height)).toBeLessThan(40)
    await expect(page.getByRole('main')).toContainText(
      'Isi formulir atau hubungi RISE lewat email atau telepon.',
    )

    await page.goto('/kontak')
    const main = page.getByRole('main')
    await expect(main.getByRole('link', { name: /WhatsApp/ })).toHaveCount(0)
    await expect(main).not.toContainText('PERLU DATA')
    await expect(main).not.toContainText('Perlu respons segera?')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /lewat formulir\. Tim RISE/,
    )
  })

  test('tombol Chat via WhatsApp dan tombol mengambang memakai wa.me dan pesan pembuka setelah Admin mengisi nomor', async ({
    page,
    request,
  }) => {
    await ubahPengaturan(request, {
      whatsapp: '0812 3456 7890',
      pesanWhatsapp: 'Halo RISE, saya ingin konsultasi & bertanya.',
    })

    await page.goto('/')
    await expect(page.getByRole('main')).toContainText(
      'Isi formulir atau hubungi RISE melalui WhatsApp.',
    )
    const tombol = page.getByRole('main').getByRole('link', { name: 'Chat via WhatsApp' })
    await expect(tombol).toBeVisible()
    await expect(tombol).toHaveAttribute(
      'href',
      'https://wa.me/6281234567890?text=Halo%20RISE%2C%20saya%20ingin%20konsultasi%20%26%20bertanya.',
    )
    await expect(page.getByRole('contentinfo')).not.toContainText('812-3456-7890')

    // Tombol mengambang selalu terlihat; tombol kembali ke atas muncul tepat di atasnya tanpa menumpuk.
    const mengambang = page.getByRole('link', { name: 'Hubungi RISE lewat WhatsApp' })
    await expect(mengambang).toBeVisible()
    await expect(mengambang).toHaveAttribute('href', /^https:\/\/wa\.me\/6281234567890\?text=/)
    await expect(mengambang).toHaveAttribute('target', '_blank')
    await page.mouse.wheel(0, 2500)
    const keAtas = page.getByRole('button', { name: 'Kembali ke atas' })
    await expect(keAtas).toHaveCSS('opacity', '1')
    await expect(keAtas).toHaveCSS('transform', 'none')
    const wa = (await mengambang.boundingBox())!
    const atas = (await keAtas.boundingBox())!
    expect(atas.y + atas.height).toBeLessThanOrEqual(wa.y)

    await page.goto('/en')
    await expect(page.getByRole('link', { name: 'Contact RISE on WhatsApp' })).toBeVisible()
  })

  test('tombol kembali ke atas muncul setelah digulir dan membawa ke puncak halaman', async ({
    page,
  }) => {
    await page.goto('/')
    const keAtas = page.getByRole('button', { name: 'Kembali ke atas' })
    await expect(keAtas).toBeHidden()

    await page.mouse.wheel(0, 2500)
    await expect(keAtas).toBeVisible()
    await keAtas.click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(10)
    await expect(page.getByRole('main')).toBeFocused()
    await expect(keAtas).toBeHidden()
  })
})
