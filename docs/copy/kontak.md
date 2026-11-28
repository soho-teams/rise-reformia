---
halaman: Kontak
url: /kontak
status: menunggu persetujuan RISE
meta_title: "Hubungi RISE | Diskusi Layanan"
meta_description: "Ceritakan kebutuhan dan tantangan organisasi atau usaha Anda lewat formulir atau WhatsApp. Tim RISE siap berdiskusi dan membantu menentukan langkah awal."
meta_description_tanpa_whatsapp: "Ceritakan kebutuhan dan tantangan organisasi atau usaha Anda lewat formulir. Tim RISE siap berdiskusi dan membantu menentukan langkah awal."
---

> Semua bagian WhatsApp hanya tampil bila nomor WhatsApp diisi di Pengaturan Situs. Selama kosong, kartu dan tombol WhatsApp disembunyikan dan teks memakai versi "tanpa WhatsApp" (SOH-364).

# Kontak

*Redesign SOH-357 (docs/rise-reformia.pen): copy hero, pengantar, placeholder, persetujuan, dan konfirmasi di bawah sudah mengikuti desain. Versi EN ada di `/en/contact` (`src/i18n/umum.en.ts`), PERLU TINJAUAN RISE. Teks bantuan per isian dan catatan privasi di bawah tombol dihapus sesuai desain.*

## Hero

**Headline:** Hubungi kami untuk diskusi layanan
**Subheadline:** Ceritakan kebutuhan dan tantangan organisasi atau usaha Anda. Tim RISE siap berdiskusi dan membantu mengidentifikasi langkah awal yang paling tepat.

## Pengantar form

**Judul:** Formulir konsultasi
Silakan lengkapi formulir berikut dengan informasi dasar. Anda tidak perlu menyiapkan penjelasan panjang; kebutuhan lebih lanjut dapat dibahas dalam diskusi awal. Semua kolom wajib diisi, kecuali yang ditandai opsional.

## Form: label, placeholder, dan pesan error

| Field | Label | Placeholder | Wajib |
|---|---|---|---|
| nama | Nama lengkap | Nama Anda | Ya |
| perusahaan | Perusahaan / organisasi | Nama perusahaan | Ya |
| jabatan | Jabatan | Contoh: HR Manager | Ya |
| email | Email | nama@perusahaan.co.id | Ya |
| telepon | Nomor telepon / WhatsApp | 08xx xxxx xxxx | Tidak |
| layanan | Layanan diminati | Pilih layanan | Ya |
| pesan | Ceritakan kebutuhan Anda | Ceritakan secara singkat situasi atau tantangan yang sedang dihadapi… | Ya |
| persetujuan | (checkbox, lihat di bawah) | | | Ya |

*Catatan: telepon dibuat opsional agar hambatan mengisi form lebih rendah. Bila RISE ingin telepon wajib, ubah di sini dan di pesan error.*

### Opsi dropdown "Layanan diminati"
1. Konsultasi Manajemen
2. Psikologi Industri & Organisasi
3. Konsultasi Bisnis
4. Training & Pengembangan
5. Belum yakin / perlu diskusi

*Developer: jika form dibuka dari halaman Layanan tertentu (`?layanan=...`), pilih opsi yang sesuai secara otomatis.*

### Checkbox persetujuan PDP (wajib dicentang)
Saya setuju data ini digunakan RISE untuk menindaklanjuti permintaan konsultasi, sesuai [Kebijakan Privasi](/kebijakan-privasi).

### Pesan error per field

| Field | Kondisi | Pesan |
|---|---|---|
| nama | kosong | Mohon isi nama Anda. |
| nama | terlalu panjang | Nama terlalu panjang. Mohon singkat hingga 100 karakter. |
| perusahaan | kosong | Mohon isi nama perusahaan atau organisasi Anda. |
| jabatan | kosong | Mohon isi jabatan Anda. |
| email | kosong | Mohon isi alamat email Anda. |
| email | format salah | Alamat email belum sesuai. Contoh yang benar: nama@perusahaan.com. |
| telepon | format salah | Nomor telepon belum sesuai. Gunakan angka saja, misalnya 081234567890 atau +6281234567890. |
| layanan | belum dipilih | Mohon pilih satu Layanan. Bila belum yakin, pilih "Belum yakin / perlu diskusi". |
| pesan | kosong | Mohon ceritakan kebutuhan Anda secara singkat. |
| pesan | terlalu pendek | Pesan terlalu singkat. Tambahkan beberapa kata agar kami memahami kebutuhan Anda. |
| pesan | terlalu panjang | Pesan terlalu panjang. Mohon ringkas hingga 2.000 karakter. |
| persetujuan | tidak dicentang | Untuk melanjutkan, mohon centang persetujuan pemrosesan data. |

*Batas karakter (100, 2.000, minimal pesan) adalah usulan; developer boleh menyesuaikan, dan teks pesan harus ikut diubah.*

### Pesan error umum (tingkat form)
- Gagal mengirim (server): Maaf, pesan Anda belum terkirim. Silakan coba lagi sebentar lagi, atau hubungi kami lewat WhatsApp.
  - Tanpa nomor WhatsApp: Maaf, pesan Anda belum terkirim. Silakan coba lagi sebentar lagi, atau hubungi kami lewat email atau telepon.
- Tidak ada koneksi: Koneksi internet Anda tampaknya terputus. Periksa koneksi, lalu coba kirim lagi.
- Terlalu banyak percobaan: Anda sudah mengirim beberapa kali dalam waktu singkat. Mohon tunggu beberapa menit, lalu coba lagi.
- Ringkasan di atas form (aksesibilitas): Ada {n} isian yang perlu diperbaiki. Periksa kolom yang ditandai.

### Tombol
- Default: Kirim permintaan konsultasi
- Sedang mengirim: Mengirim...

## Pesan konfirmasi terkirim

**Judul:** Terima kasih, permintaan Anda sudah kami terima.
**Isi:** Kami akan menghubungi Anda melalui email.
**Penutup:** Perlu respons segera? Mari terhubung dengan RISE melalui WhatsApp.
**Tombol:** Chat via WhatsApp
**Tautan sekunder:** Kembali ke Beranda

### Email konfirmasi otomatis ke Lead (opsional)
**Subjek:** Permintaan konsultasi Anda sudah kami terima
**Isi:**
Selamat pagi/siang/sore, {nama},

Terima kasih sudah menghubungi RISE. Permintaan konsultasi Anda untuk {layanan} sudah kami terima.

Tim kami akan segera menghubungi Anda. Bila ada hal mendesak, balas email ini atau hubungi kami lewat WhatsApp di `[PERLU DATA RISE: nomor WhatsApp]`.

Salam hangat,
Tim RISE

## Kartu WhatsApp (kolom kanan)

**Judul:** Perlu respons segera?
**Isi:** Mari terhubung dengan RISE melalui WhatsApp.
**Tombol:** Chat via WhatsApp

## Kontak langsung

**Judul section:** Atau hubungi kami langsung
- WhatsApp: lewat kartu WhatsApp di atas, bila nomor diisi di Pengaturan Situs
- Email: business@rise-reformia.id
- Telepon: 021 7362 639
- Alamat: Ged. Bintaro Business Center, Jl. RC Veteran No. 1-i, RT 001/RW 003, Kel. Bintaro, Kec. Pesanggrahan, Jakarta Selatan 12330
- Jam layanan: Senin–Jumat, 08.00–17.00 WIB (versi EN: Monday–Friday, 08:00–17:00 WIB; diatur per bahasa di Pengaturan Situs)

## Kartu peta

Gambar statis (ilustrasi, bukan peta lokasi) dengan tombol **Buka di Google Maps** yang membuka pencarian alamat kantor di Google Maps. Tidak memakai iframe.

## Tombol WhatsApp

**Label tombol:** Chat via WhatsApp

**Pesan pembuka bawaan (default, dari halaman mana pun tanpa konteks Layanan):**
Halo RISE, saya ingin berdiskusi tentang kebutuhan organisasi/usaha saya. Mohon informasinya.

**Pesan bawaan per halaman Layanan:** lihat bagian akhir setiap halaman Layanan. Polanya:
Halo RISE, saya tertarik dengan Layanan {nama Layanan} dan ingin berdiskusi lebih lanjut.

*Developer: pesan di atas di-URL-encode pada tautan `https://wa.me/{nomor}?text=...`. Nomor memakai format internasional tanpa tanda plus.*

*Pesan pembuka bawaan juga punya versi EN di Pengaturan Situs: "Hello RISE, I would like to discuss my organization’s or business’s needs. Please share more information."*
