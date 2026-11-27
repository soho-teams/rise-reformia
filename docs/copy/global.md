---
halaman: Global (navigasi, footer, 404, tombol CTA)
url: komponen bersama
status: menunggu persetujuan RISE
meta_title: "RISE | Reformia Inspirasi Semesta"
meta_description: "RISE (Reformia Inspirasi Semesta) adalah firma konsultan manajemen, psikologi industri dan organisasi, bisnis, serta pengembangan SDM untuk Klien B2B."
---

# Microcopy Global

## Pola meta title halaman lain
Pola: `{Judul halaman} | RISE`, maksimal 60 karakter. Insight: `{Judul Insight} | Insight RISE` (potong judul bila melebihi 60 karakter).

## Navigasi utama (header)

Sumber: desain redesign `docs/rise-reformia.pen` (SOH-352). Versi bahasa Inggris ada di `src/i18n/umum.en.ts`.

| Urutan | Label | Tujuan |
|---|---|---|
| 1 | Beranda | / |
| 2 | Layanan (dropdown) | submenu di bawah |
| 3 | Insight | /insight |
| 4 | Tentang Kami | /tentang-kami |
| 5 | Kontak | /kontak |
| pemilih bahasa | ID / EN | halaman padanan di bahasa lain |
| tombol | Hubungi kami | /kontak |

### Submenu Layanan
Judul kecil: **RISE menyediakan 4 layanan utama**

| Layanan | Deskripsi singkat |
|---|---|
| Konsultasi Manajemen | Strategi, struktur, dan proses bisnis |
| Konsultasi Bisnis | Penataan dan pengembangan usaha |
| Jasa Psikologi Industri & Organisasi | Asesmen, rekrutmen, dan diagnosis organisasi |
| Pelatihan & Pengembangan | Program kompetensi sesuai kebutuhan |

### Mobile
- Tombol menu (aria-label): Menu
- Pemilih bahasa dan tombol Hubungi kami ada di dalam panel menu.
- Tautan lompat (aksesibilitas): Lewati ke konten utama

## Footer

**Tagline footer:** Human Insight. Business Impact.
**Deskripsi:**
Kami adalah konsultan manajemen dan bisnis yang memadukan pemikiran strategis, keahlian di bidang modal manusia, serta penerapan perilaku organisasi untuk membantu berbagai organisasi menggali potensi mereka, memperkuat kapabilitas organisasi, dan mencapai kinerja bisnis yang berkelanjutan.

Pendekatan kami mengombinasikan pemahaman mendalam mengenai manusia, dinamika organisasi, dan tantangan bisnis untuk menghadirkan solusi yang praktis, berdampak, dan berkelanjutan.

**Kolom Layanan:** keempat Layanan (tautan sama seperti submenu)
**Kolom Kontak:** email, telepon kantor, jam layanan (dari Pengaturan Situs), ditambah media sosial bila diisi Admin
**Kolom Kantor:** alamat kantor (dari Pengaturan Situs)

**Baris legal:**
- © {tahun berjalan} PT Reformia Inspirasi Semesta
- Kebijakan Privasi

*Developer: tahun diambil otomatis dari tanggal sistem.*

## Tombol CTA (daftar terpusat)

| Konteks | Label |
|---|---|
| CTA utama di seluruh situs | Jadwalkan konsultasi |
| Tombol WhatsApp | Chat via WhatsApp |
| Kirim form | Kirim permintaan konsultasi |
| Form mengirim | Mengirim... |
| Kartu Layanan | Lihat Layanan |
| Daftar Insight | Baca semua Insight |
| Kartu Insight | Baca selengkapnya |
| Navigasi Insight | Sebelumnya / Berikutnya |
| Kembali | Kembali ke Beranda |
| Floating WhatsApp (aria-label) | Hubungi RISE lewat WhatsApp |

## Halaman Insight (judul dan keadaan kosong)

**Judul halaman:** Insight
**Subjudul:** Tulisan dari tim RISE tentang strategi, SDM, dan pengembangan usaha.
**Filter:** Semua / {nama Layanan sebagai Kategori Insight}
**Meta title:** Insight dari Tim RISE | Strategi, SDM, dan Bisnis
**Meta description:** Tulisan tim RISE seputar manajemen, psikologi industri dan organisasi, konsultasi bisnis, serta pengembangan kompetensi untuk HR, direksi, dan owner.
**Kosong:** Belum ada Insight yang diterbitkan. Silakan kembali lagi segera.
**Kosong untuk filter:** Belum ada Insight di kategori ini. Coba lihat kategori lain.
**CTA di akhir Insight:** Punya tantangan serupa di organisasi Anda? Ceritakan kepada kami. [Jadwalkan konsultasi]

*Catatan: meta title Insight di atas 53 karakter, description 154 karakter.*

## Halaman 404

**Meta title:** Halaman tidak ditemukan | RISE
**Meta description:** Halaman yang Anda cari tidak ditemukan. Kembali ke Beranda atau hubungi tim RISE.
**Judul:** Halaman ini tidak ditemukan.
**Isi:** Tautan yang Anda buka mungkin sudah berubah atau salah ketik. Mari kembali ke jalur yang tepat.
**Tombol utama:** Kembali ke Beranda
**Tautan alternatif:** Lihat Layanan kami · Hubungi kami

## Halaman error umum (500)

**Judul:** Ada kendala di pihak kami.
**Isi:** Halaman belum bisa ditampilkan. Silakan muat ulang beberapa saat lagi. Bila berlanjut, hubungi kami lewat WhatsApp.
**Tombol:** Muat ulang

## Banner cookie (hanya jika situs memakai cookie non-esensial)

**Isi:** Kami memakai cookie untuk memahami cara pengunjung memakai situs ini. Anda dapat menerima atau menolaknya. Selengkapnya di Kebijakan Privasi.
**Tombol:** Terima / Tolak
`[PERLU DATA RISE: tentukan setelah ada keputusan alat analitik]`
