const site = {
  name: 'RISE',
  legalName: 'Reformia Inspirasi Semesta',
  // Meta bawaan dari docs/copy/global.md (SOH-142).
  title: 'RISE | Reformia Inspirasi Semesta',
  altGambarOg: 'RISE, Reformia Inspirasi Semesta: menata organisasi dengan cara yang manusiawi.',
  description:
    'RISE (Reformia Inspirasi Semesta) adalah firma konsultan manajemen, psikologi industri dan organisasi, bisnis, serta pengembangan SDM untuk Klien B2B.',
}

// Urutan dan nama mengikuti desain redesign (docs/rise-reformia.pen, SOH-352).
const layanan = {
  'konsultasi-manajemen': 'Konsultasi Manajemen',
  'konsultasi-bisnis': 'Konsultasi Bisnis',
  'psikologi-industri-organisasi': 'Jasa Psikologi Industri & Organisasi',
  'pelatihan-pengembangan': 'Pelatihan & Pengembangan',
}

/**
 * Teks umum: navigasi, form, Layanan, Insight, dan pesan error. Bagian ini boleh diimpor komponen
 * client (lewat getMessagesUmum) karena ringan; copy panjang per halaman ada di ./halaman/.
 */
export const umum = {
  site,
  // Label bersama halaman Layanan (docs/copy/global.md dan mockup Layanan).
  halamanLayananUmum: {
    lokasiHalaman: 'Lokasi halaman',
    chatWhatsapp: 'Chat via WhatsApp',
  },
  layanan,
  // Header dan footer mengikuti desain redesign (SOH-352).
  layout: {
    lompat: 'Lewati ke konten utama',
    logoLabel: 'RISE, Beranda',
    navLabel: 'Navigasi utama',
    nav: { beranda: 'Beranda', layanan: 'Layanan', insight: 'Insight', tentangKami: 'Tentang Kami', kontak: 'Kontak' },
    menu: 'Menu',
    // CTA di dalam halaman; halaman yang di-redesign memakai label dari desainnya sendiri.
    cta: 'Jadwalkan konsultasi',
    ctaHeader: 'Hubungi kami',
    dropdownLayanan: {
      judul: 'RISE menyediakan 4 layanan utama',
      deskripsi: {
        'konsultasi-manajemen': 'Strategi, struktur, dan proses bisnis',
        'konsultasi-bisnis': 'Penataan dan pengembangan usaha',
        'psikologi-industri-organisasi': 'Asesmen, rekrutmen, dan diagnosis organisasi',
        'pelatihan-pengembangan': 'Program kompetensi sesuai kebutuhan',
      },
    },
    bahasa: {
      label: 'Pilih bahasa',
      nama: { id: 'Bahasa Indonesia', en: 'English' },
    },
    tombolWhatsapp: 'Hubungi RISE lewat WhatsApp',
    footer: {
      tagline: 'Human Insight. Business Impact.',
      deskripsi: [
        'Kami adalah konsultan manajemen dan bisnis yang memadukan pemikiran strategis, keahlian di bidang modal manusia, serta penerapan perilaku organisasi untuk membantu berbagai organisasi menggali potensi mereka, memperkuat kapabilitas organisasi, dan mencapai kinerja bisnis yang berkelanjutan.',
        'Pendekatan kami mengombinasikan pemahaman mendalam mengenai manusia, dinamika organisasi, dan tantangan bisnis untuk menghadirkan solusi yang praktis, berdampak, dan berkelanjutan.',
      ],
      judulLayanan: 'Layanan',
      judulKontak: 'Kontak',
      judulKantor: 'Kantor',
      mediaSosial: 'Media sosial',
      kebijakanPrivasi: 'Kebijakan Privasi',
      hakCipta: (tahun: number) => `© ${tahun} PT Reformia Inspirasi Semesta`,
    },
  },
  // Copy dari docs/copy/global.md, bagian Halaman Insight (SOH-142).
  // Copy Insight dari desain redesign (SOH-355).
  insight: {
    meta: {
      title: 'Insight dari Tim RISE | Strategi, SDM, dan Bisnis',
      description:
        'Tulisan tim RISE seputar manajemen, psikologi industri dan organisasi, konsultasi bisnis, serta pengembangan kompetensi untuk HR, direksi, dan pemilik usaha.',
    },
    metaDetail: (judul: string) => `${judul} | Insight RISE`,
    judul: 'Insight',
    subjudul: 'Tulisan dari tim RISE tentang strategi, SDM, dan pengembangan usaha.',
    filterLabel: 'Saring menurut Kategori Insight',
    filterSemua: 'Semua',
    labelPilihan: 'Artikel pilihan',
    bacaArtikel: 'Baca artikel',
    artikelTerbaru: 'Artikel terbaru',
    kosongFilter: 'Belum ada Insight di kategori ini. Coba lihat kategori lain.',
    kosong: {
      judul: 'Belum ada Insight yang diterbitkan.',
      isi: 'Silakan kembali lagi segera. Tim RISE sedang menyiapkan tulisan seputar strategi, SDM, dan pengembangan usaha.',
      tombolLayanan: 'Kenali layanan kami',
      tombolBeranda: 'Kembali ke Beranda',
      topik: 'Topik yang akan kami bahas',
    },
    penulis: 'Tim RISE',
    waktuBaca: (menit: number) => `${menit} menit baca`,
    sebelumnya: 'Halaman sebelumnya',
    berikutnya: 'Halaman berikutnya',
    navigasiHalaman: 'Halaman daftar Insight',
    halamanKe: (n: number) => `Halaman ${n}`,
    ajakan: {
      judul: 'Punya tantangan serupa di organisasi Anda?',
      isi: 'Ceritakan kepada kami. Diskusi awal tanpa biaya untuk memahami kebutuhan Anda.',
      tombol: 'Ceritakan kepada kami',
    },
    // Kartu di samping artikel bila Editor tidak mengisi ajakan khusus.
    ajakanArtikel: {
      judul: 'Ingin membahas topik ini untuk organisasi Anda?',
      isi: 'Diskusikan kebutuhan organisasi Anda bersama tim RISE.',
      tombol: 'Diskusi awal gratis',
    },
    bagikan: {
      label: 'Bagikan',
      linkedin: 'Bagikan ke LinkedIn',
      whatsapp: 'Bagikan lewat WhatsApp',
      email: 'Bagikan lewat email',
      salin: 'Salin tautan',
      tersalin: 'Tautan disalin',
    },
    referensi: 'Referensi',
    terkait: 'Artikel terkait',
    pratinjau: 'Anda melihat pratinjau draf. Halaman ini belum tampil untuk publik.',
    keluarPratinjau: 'Keluar dari pratinjau',
    rutePratinjau: {
      perluMasuk: 'Masuk ke CMS untuk melihat pratinjau.',
      slugTidakValid: 'Slug tidak valid.',
    },
  },
  halaman404: {
    meta: {
      title: 'Halaman tidak ditemukan | RISE',
      description: 'Halaman yang Anda cari tidak ditemukan. Kembali ke Beranda atau hubungi tim RISE.',
    },
    judul: 'Halaman ini tidak ditemukan.',
    isi: 'Tautan yang Anda buka mungkin sudah berubah atau salah ketik. Mari kembali ke jalur yang tepat.',
    beranda: 'Kembali ke Beranda',
    layanan: 'Lihat Layanan kami',
    kontak: 'Hubungi kami',
  },
  // Copy dari docs/copy/kontak.md (SOH-142).
  lead: {
    meta: {
      title: 'Jadwalkan Konsultasi dengan RISE | Kontak',
      description:
        'Ceritakan kebutuhan organisasi atau usaha Anda lewat form atau WhatsApp. Tim RISE akan menanggapi dan membantu menentukan langkah awal.',
    },
    judul: 'Jadwalkan konsultasi.',
    subjudul:
      'Ceritakan kebutuhan organisasi atau usaha Anda. Kami akan menanggapi dan membantu menentukan langkah awal yang tepat.',
    pengantar:
      'Isi form di bawah ini. Cukup informasi dasar, tidak perlu sempurna. Detailnya bisa kita bahas saat berdiskusi. Semua isian wajib, kecuali yang ditandai opsional.',
    label: {
      nama: 'Nama lengkap',
      perusahaan: 'Perusahaan / organisasi',
      jabatan: 'Jabatan',
      email: 'Email',
      telepon: 'Nomor telepon / WhatsApp',
      layanan: 'Layanan diminati',
      pesan: 'Ceritakan kebutuhan Anda',
      opsional: '(opsional)',
      pilihLayanan: 'Pilih Layanan',
    },
    placeholder: {
      nama: 'Nama Anda',
      perusahaan: 'Nama perusahaan atau usaha',
      jabatan: 'Contoh: HR Manager, Direktur, Owner',
      email: 'nama@perusahaan.com',
      telepon: '0812 3456 7890',
      pesan: 'Contoh: kami sedang menata ulang struktur organisasi dan ingin berdiskusi tentang langkah awalnya.',
    },
    bantuan: {
      email: 'Kami membalas ke alamat ini.',
      telepon: 'Isi bila Anda lebih nyaman dihubungi lewat telepon atau WhatsApp.',
      pesan: 'Beberapa kalimat sudah cukup.',
    },
    layanan: {
      ...layanan,
      'belum-yakin': 'Belum yakin / perlu diskusi',
    },
    judulForm: 'Form permintaan konsultasi',
    // Kalimat persetujuan dipecah supaya "Kebijakan Privasi" bisa menjadi tautan.
    persetujuan: {
      awal: 'Saya menyetujui RISE memproses data pribadi yang saya isi pada form ini untuk menanggapi permintaan konsultasi saya, sesuai ',
      tautan: 'Kebijakan Privasi',
      akhir: '.',
    },
    error: {
      namaKosong: 'Mohon isi nama Anda.',
      namaPanjang: 'Nama terlalu panjang. Mohon singkat hingga 100 karakter.',
      perusahaanKosong: 'Mohon isi nama perusahaan atau organisasi Anda.',
      jabatanKosong: 'Mohon isi jabatan Anda.',
      emailKosong: 'Mohon isi alamat email Anda.',
      emailFormat: 'Alamat email belum sesuai. Contoh yang benar: nama@perusahaan.com.',
      teleponFormat: 'Nomor telepon belum sesuai. Gunakan angka saja, misalnya 081234567890 atau +6281234567890.',
      layananKosong: 'Mohon pilih satu Layanan. Bila belum yakin, pilih "Belum yakin / perlu diskusi".',
      pesanKosong: 'Mohon ceritakan kebutuhan Anda secara singkat.',
      pesanPendek: 'Pesan terlalu singkat. Tambahkan beberapa kata agar kami memahami kebutuhan Anda.',
      pesanPanjang: 'Pesan terlalu panjang. Mohon ringkas hingga 2.000 karakter.',
      persetujuan: 'Untuk melanjutkan, mohon centang persetujuan pemrosesan data.',
      terlaluSering: 'Anda sudah mengirim beberapa kali dalam waktu singkat. Mohon tunggu beberapa menit, lalu coba lagi.',
      server: 'Maaf, pesan Anda belum terkirim. Silakan coba lagi sebentar lagi, atau hubungi kami lewat WhatsApp.',
      offline: 'Koneksi internet Anda tampaknya terputus. Periksa koneksi, lalu coba kirim lagi.',
      ringkasan: (n: number) => `Ada ${n} isian yang perlu diperbaiki. Periksa kolom yang ditandai.`,
    },
    tombol: { kirim: 'Kirim permintaan konsultasi', mengirim: 'Mengirim...' },
    labelHoneypot: 'Situs web',
    catatanPrivasi: 'Data Anda hanya kami gunakan untuk menanggapi permintaan ini. Baca selengkapnya di ',
    sukses: {
      judul: 'Terima kasih, permintaan Anda sudah kami terima.',
      // Waktu respons belum ditetapkan RISE; jangan menjanjikan durasi sampai ada datanya.
      // Kalimat "salinan konfirmasi ke email" dari copy dihilangkan karena belum ada email otomatis ke Lead.
      isi: 'Kami akan menghubungi Anda melalui email.',
      penandaWaktu: 'PERLU DATA RISE: waktu respons, usulan: dalam 1 hari kerja',
      penutup: 'Butuh jawaban lebih cepat? Anda dapat langsung menghubungi kami lewat WhatsApp.',
      tombolWhatsapp: 'Chat via WhatsApp',
      kembali: 'Kembali ke Beranda',
    },
    kontakLangsung: {
      judul: 'Atau hubungi kami langsung',
      whatsapp: 'WhatsApp',
      email: 'Email',
      telepon: 'Telepon kantor',
      alamat: 'Alamat',
      jam: 'Jam layanan',
      penandaWhatsapp: 'PERLU DATA RISE: nomor WhatsApp bisnis',
    },
  },
}
