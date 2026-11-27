/**
 * Melihat pengguna CMS dan mengganti kata sandi satu akun langsung di database (Payload Local API),
 * untuk saat tidak ada yang ingat kata sandi Admin dan SMTP belum diatur. Dijalankan di terminal
 * sendiri; kata sandi baru dibaca dari environment, bukan argumen.
 *
 * Wajib NODE_ENV=production: dalam mode lain Payload melakukan push schema ke database tujuan.
 *
 *   # 1. Lihat daftar pengguna dan perannya
 *   NODE_ENV=production DATABASE_URL='...' pnpm payload run scripts/atur-sandi-admin.ts
 *
 *   # 2. Ganti kata sandi satu akun
 *   read -s -p "Kata sandi baru: " SANDI_BARU && export SANDI_BARU && echo
 *   NODE_ENV=production DATABASE_URL='...' EMAIL=nama@contoh.id pnpm payload run scripts/atur-sandi-admin.ts
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const { EMAIL, SANDI_BARU } = process.env

async function main() {
  if (process.env.NODE_ENV !== 'production') {
    throw new Error('Jalankan dengan NODE_ENV=production supaya Payload tidak mengubah schema database tujuan.')
  }
  const payload = await getPayload({ config })

  if (!EMAIL) {
    const { docs } = await payload.find({ collection: 'users', limit: 100, depth: 0, sort: 'email' })
    console.log('Pengguna CMS:')
    for (const u of docs) console.log(`  ${u.email}  (${u.peran})`)
    console.log('\nJalankan lagi dengan EMAIL=... dan SANDI_BARU untuk mengganti kata sandi salah satunya.')
    return
  }

  if (!SANDI_BARU || SANDI_BARU.length < 12) throw new Error('Isi SANDI_BARU minimal 12 karakter.')
  const { docs } = await payload.find({ collection: 'users', where: { email: { equals: EMAIL } }, limit: 1, depth: 0 })
  if (!docs[0]) throw new Error(`Tidak ada pengguna dengan email ${EMAIL}. Jalankan tanpa EMAIL untuk melihat daftarnya.`)

  await payload.update({ collection: 'users', id: docs[0].id, data: { password: SANDI_BARU } })
  console.log(`Kata sandi ${EMAIL} (${docs[0].peran}) sudah diganti. Silakan masuk di /admin.`)
}

// `payload run` mengakhiri proses setelah modul ini selesai dievaluasi, jadi main ditunggu di level atas.
try {
  await main()
} catch (err) {
  console.error(err instanceof Error ? err.message : err)
  process.exitCode = 1
}
