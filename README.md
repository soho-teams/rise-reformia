# RISE — Website Korporat

Website korporat RISE (Reformia Inspirasi Semesta) di `rise-reformia.id`: Next.js + Payload CMS + PostgreSQL ([ADR-0001](docs/adr/0001-nextjs-payload-cms-di-satu-vps.md)). Istilah domain ada di [CONTEXT.md](CONTEXT.md). Pekerjaan dilacak di Linear, project **Rise Reformia** (team SOH).

## Menjalankan secara lokal

Dengan Docker:

```bash
docker compose up
```

`.env` opsional untuk mode Docker; tanpa file itu dipakai nilai dev bawaan.

Tanpa Docker (butuh PostgreSQL 16 dan pnpm):

```bash
cp .env.example .env   # sesuaikan DATABASE_URL
pnpm install
pnpm dev
```

Buka http://localhost:3000 untuk website dan http://localhost:3000/admin untuk panel admin. Pada database kosong, panel admin meminta pembuatan pengguna pertama, yang otomatis menjadi Admin.

Untuk akun contoh setiap peran, jalankan `pnpm seed`. Skrip ini membuat `admin@rise.local`, `editor@rise.local`, dan `penulis@rise.local` dengan kata sandi `rahasia-dev-123` (ubah lewat `SEED_PASSWORD`). Skrip menolak berjalan di produksi dan melewati akun yang sudah ada.

## Peran pengguna CMS

Peran bertingkat: Admin ⊃ Editor ⊃ Penulis. Gunakan helper di `src/access/peran.ts` (`minimal('editor')`, `fieldMinimal('admin')`, `punyaPeran(user, 'admin')`) untuk aturan akses koleksi dan global baru, jangan menulis ulang pengecekan peran.

Pengaman di koleksi Pengguna: pengguna pertama otomatis Admin, Admin terakhir tidak bisa diturunkan atau dihapus, dan Admin tidak bisa menghapus akunnya sendiri. Tes yang perlu mengosongkan koleksi memakai `kosongkanPengguna()` di `tests/helpers/payload.ts`.

## Tes

| Perintah | Isi |
|---|---|
| `pnpm test:int` | Seam 1: Payload Local API di atas database uji |
| `pnpm test:e2e` | Seam 2: smoke Playwright terhadap build produksi |
| `pnpm lint`, `pnpm typecheck` | Pemeriksaan statis |

Di Seam 2, project `setup` (`tests/e2e/pengguna-pertama.setup.ts`) membuat Admin lewat alur pengguna pertama sebelum tes lain berjalan. Tes yang butuh login memakai `masukAdmin()` dari `tests/e2e/akun.ts`.

Kedua seam memakai `TEST_DATABASE_URL` (bawaan: `postgres://rise:rise@localhost:5432/rise_test`). **Isi database ini dihapus setiap kali tes berjalan**, jadi jangan arahkan ke database dev atau produksi. Sekali saja sebelum `test:e2e` pertama, jalankan `pnpm exec playwright install chromium`.

## Dua bahasa (ID dan EN)

Situs publik tersedia dalam bahasa Indonesia (tanpa awalan URL) dan Inggris (di bawah `/en`, dengan segmen dan slug terjemahan, misalnya `/en/services/management-consulting`).

- **Rute**: setiap bahasa punya root layout sendiri, `src/app/(frontend)/(id)/` dan `src/app/(frontend)/(en)/en/`, supaya `<html lang>` benar sejak HTML pertama. File rute di sana tipis: implementasi halaman ada di `src/halaman/` dan menerima prop `locale`. Halaman baru berarti dua file rute (satu per bahasa) yang memanggil komponen yang sama.
- **URL**: satu-satunya pemetaan ID↔EN ada di `src/situs/rute.ts`. Pakai `rute(locale)` untuk semua tautan internal; `padanan()` dipakai tombol bahasa, dan `metadataHalaman()` memakainya untuk `hreflang` (id, en, x-default=id). Parameter query (`?kategori=`, `?layanan=`) selalu memakai slug Layanan internal.
- **Teks**: kamus per bahasa di `src/i18n` (`id.ts`, `en.ts`, teks umum `umum.ts` dan `umum.en.ts`) dengan bentuk yang sama, jadi TypeScript menolak kunci yang terlewat. Draf terjemahan Inggris ditandai `PERLU TINJAUAN RISE` sampai ditinjau tim RISE.
- Bahasa hanya dipilih lewat tombol ID/EN: tidak ada redirect otomatis dari `Accept-Language` dan tidak ada cookie.

## Lead (permintaan konsultasi)

Form di `/kontak` mengirim lewat server action ke `submitLead` (`src/lead/submitLead.ts`), satu-satunya pintu masuk Lead: validasi, honeypot, rate limit 5 kiriman per IP per 10 menit, simpan, lalu notifikasi lewat `LeadNotifier`. Notifikasi memakai SMTP dari variabel `SMTP_*` (lihat `.env.example`) dan dikirim ke email tujuan yang diatur Admin di global **Pengaturan Situs**. Bila SMTP belum diatur atau gagal, Lead tetap tersimpan dengan status notifikasi `gagal`. Hanya Admin yang bisa melihat Lead. Rate limit membaca IP dari header `CF-Connecting-IP` yang diisi Cloudflare Tunnel (cadangan: `X-Real-IP`). Port aplikasi hanya dibuka di 127.0.0.1, jadi header ini tidak bisa dipalsukan dari luar (SOH-146).

Di panel admin, Admin menandai status tindak lanjut Lead (`baru`, `dihubungi`, `selesai`), menyaring dan mencari Lead, lalu mengekspor hasilnya lewat tombol di atas daftar (`GET /api/leads/ekspor-csv`, memakai parameter `where` dan `search` yang sama dengan daftar). CSV memakai pemisah koma dengan BOM UTF-8, dan isian yang bisa dibaca sebagai rumus spreadsheet dinetralkan. Menghapus Lead bersifat permanen (tidak ada versi atau tempat sampah), sesuai hak subjek data UU PDP.

Form juga ada di `/en/contact`. Setiap Lead mencatat `bahasa` (`id` atau `en`) dari halaman tempat form dikirim; bahasa ini menentukan bahasa pesan error, ikut diekspor ke CSV sebagai kolom "Bahasa form", dan tercantum di email notifikasi (yang tetap berbahasa Indonesia). Pesan pembuka WhatsApp dan jam layanan di Pengaturan Situs diisi per bahasa (pilih bahasa di pojok kanan atas panel admin).

## Insight

Koleksi `insight` memakai drafts. Penulis menyusun draf miliknya sendiri. Editor ke atas menerbitkan, menarik, dan menyunting Insight siapa pun. Publik hanya melihat Insight yang terbit (`/insight`, `/insight/[slug]`). Setiap perubahan Insight memanggil `revalidasiSitus()` (`src/insight/revalidasi.ts`), jadi halaman yang sudah di-cache diperbarui tanpa deploy ulang. Tanda revalidasi ini hanya ada di memori server, jadi layout publik juga memasang `revalidate = 3600`: bila server restart sebelum halaman diminta lagi, versi lama pulih sendiri paling lama satu jam.

Teks Insight (judul, slug, ringkasan, isi, referensi, kartu ajakan, SEO) punya versi per bahasa. Versi Indonesia wajib; versi Inggris diisi Editor dengan memilih bahasa **English** di panel admin, lalu menerbitkan. Insight tanpa judul Inggris tidak tampil di `/en/insights` maupun di sitemap EN; semua kueri publik di `src/insight/data.ts` membaca satu bahasa tanpa fallback. Bila pengunjung membuka slug milik bahasa lain (misalnya lewat tombol bahasa), halaman detail mengarahkan ke slug padanannya, atau ke daftar Insight bila versi bahasa itu belum ada.

Centang **Artikel pilihan** menampilkan Insight sebagai kartu besar di atas daftar; tanpa centang, Insight terbaru yang dipakai. Detail Insight menampilkan maksimal tiga artikel terkait dari Kategori Insight yang sama. Gambar diagram untuk artikel HPO (versi ID dan EN, gaya desain) ada di `docs/images/insight/`; `hpo-diagram-sumber.png` adalah diagram asli dari buku rujukan.

Kategori Insight adalah relasi ke koleksi `layanan`. Empat entrinya dibuat otomatis saat Payload mulai (`pastikanLayanan` di `onInit`), memakai slug yang sama dengan isian Layanan di form Lead (`src/layanan.ts`), dan tidak bisa ditambah atau dihapus dari admin.

Penulis Insight terisi otomatis dari pengguna yang login dan hanya dipakai di CMS; situs publik selalu menampilkan "Tim RISE". Bila akun penulis dihapus, Insight-nya tetap ada dan isian penulisnya dikosongkan (FK `ON DELETE SET NULL`).

Tombol Pratinjau di admin membuka `/next/pratinjau?slug=...`. Rute ini hanya mengaktifkan draft mode bila pengguna sedang login ke CMS, dan draf hanya terbaca selama sesi itu masih aktif. `/next/keluar-pratinjau` mematikannya kembali.

## SEO

- Metadata halaman dibuat lewat `metadataHalaman()` (`src/situs/metadata.ts`): judul, deskripsi, URL kanonis, Open Graph, dan Twitter Card. Halaman tanpa gambar sendiri memakai `public/brand/og-rise.png` (sumbernya `docs/brand/og-bawaan.html`).
- `sitemap.xml` dibuat per permintaan dan memuat halaman statis serta Insight terbit dalam kedua bahasa, masing-masing dengan pasangan `hreflang`. Tambahkan halaman baru ke `halamanStatis()` di `src/app/(frontend)/sitemap.ts`.
- `robots.txt` (`src/app/robots.ts`) memblokir `/admin`, `/api`, dan `/next`.
- JSON-LD ada di `src/situs/jsonLd.ts`: Organization di Beranda, Article dan BreadcrumbList di detail Insight.
- `SITE_URL` menentukan domain kanonis. Staging mengisi `SITE_NOINDEX=true` saat build dan saat server berjalan (halaman statis membacanya saat build; robots, sitemap, dan halaman dinamis saat berjalan), sehingga semua halaman diberi `noindex` dan `robots.txt` memblokir semuanya. `www.rise-reformia.id` diarahkan permanen ke `rise-reformia.id` (`next.config.ts`).

## Database dan migrasi

- Dev dan tes: Payload melakukan push schema secara otomatis.
- Produksi: migrasi di `src/migrations/` dijalankan otomatis saat Payload pertama diinisialisasi (request pertama setelah start).
- Setiap mengubah koleksi atau global, buat migrasi baru dengan `pnpm migrate:create <nama>` dan commit bersama perubahannya.
- Jalankan `pnpm payload migrate` sebelum `next build` pada database yang masih punya migrasi tertunda (seperti Seam 2). Build merender halaman statis di beberapa worker paralel; tanpa langkah itu, worker bisa menjalankan migrasi atau membuat baris global yang sama bersamaan. Karena itu data awal yang wajib ada (global Pengaturan Situs, sektor pengalaman Klien) dibuat di migrasi, bukan hanya di `onInit`.
- Localization Payload aktif (`id` bawaan, `en`, fallback ke `id`). Field yang isinya berbeda per bahasa ditandai `localized: true`.

## Produksi

`Dockerfile` membangun image Next.js standalone (`node server.js`). Variabel wajib: `DATABASE_URL` dan `PAYLOAD_SECRET`. Folder `media/` berisi unggahan dan perlu dipasang sebagai volume.

- `DATABASE_POOL_MAX` membatasi koneksi database per proses (bawaan 10, minimal 3, karena menyimpan Insight butuh 3 koneksi sekaligus).
- Penyimpanan Media di S3 bersifat opsional dan hanya aktif bila `S3_BUCKET` diisi (lihat `.env.example`).
