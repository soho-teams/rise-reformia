// Copy dari docs/copy/kebijakan-privasi.md (SOH-142), dibuat sekali dengan skrip dari markdown.
// Teks memakai **tebal** dan `[PERLU DATA RISE: ...]`, dirender oleh TeksInline.
// Status DRAF: selama `draf` terisi, banner dan penanda tampil di semua environment, karena
// banyak penanda berada di tengah kalimat. Disetujui RISE 28 November 2026 dengan ketentuan yang
// umum dipakai, jadi `draf` dikosongkan dan semua penanda sudah diisi.

type Blok = { jenis: 'h2'; teks: string } | { jenis: 'p'; teks: string } | { jenis: 'ul' | 'ol'; butir: string[] }

export type KebijakanPrivasi = {
  meta: { title: string; description: string }
  judul: string
  draf?: string
  /** Catatan di atas teks terjemahan bahwa versi bahasa Indonesia yang berlaku. */
  catatanBahasa?: string
  info: { label: string; isi: string }[]
  blok: Blok[]
}

export const kebijakanPrivasi: KebijakanPrivasi = {
  meta: {
    title: 'Kebijakan Privasi | RISE',
    description:
      'Cara RISE (Reformia Inspirasi Semesta) mengumpulkan, memakai, dan melindungi data pribadi Anda, mengacu pada UU No. 27 Tahun 2022 tentang PDP.',
  },
  judul: 'Kebijakan Privasi',
  info: [
    {
      label: 'Berlaku sejak',
      isi: '28 November 2026',
    },
    {
      label: 'Pembaruan terakhir',
      isi: '28 November 2026',
    },
  ],
  blok: [
    {
      jenis: 'h2',
      teks: 'Pengantar',
    },
    {
      jenis: 'p',
      teks: 'Kami di RISE (Reformia Inspirasi Semesta) menghargai kepercayaan Anda. Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan melalui situs ini, untuk apa kami menggunakannya, berapa lama kami menyimpannya, dan hak apa yang Anda miliki. Kami menyusunnya mengacu pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).',
    },
    {
      jenis: 'h2',
      teks: '1. Pengendali data pribadi',
    },
    {
      jenis: 'p',
      teks: 'Pengendali data pribadi adalah PT Reformia Inspirasi Semesta (RISE), beralamat di Ged. Bintaro Business Center, Jl. RC Veteran No. 1-i, RT 001/RW 003, Kel. Bintaro, Kec. Pesanggrahan, Jakarta Selatan 12330.',
    },
    {
      jenis: 'p',
      teks: 'Kontak untuk urusan data pribadi: business@rise-reformia.id dengan subjek "Data Pribadi".',
    },
    {
      jenis: 'h2',
      teks: '2. Data yang kami kumpulkan',
    },
    {
      jenis: 'p',
      teks: '**Data yang Anda berikan lewat form konsultasi:**',
    },
    {
      jenis: 'ul',
      butir: [
        'Nama lengkap',
        'Nama perusahaan atau organisasi',
        'Jabatan',
        'Alamat email',
        'Nomor telepon (jika Anda mengisinya)',
        'Layanan yang diminati',
        'Isi pesan yang Anda tulis',
      ],
    },
    {
      jenis: 'p',
      teks: '**Data yang Anda berikan lewat WhatsApp atau email:** Nomor telepon, nama profil, dan isi percakapan saat Anda menghubungi kami.',
    },
    {
      jenis: 'p',
      teks: '**Data teknis yang terkumpul otomatis:** Saat Anda membuka situs ini, server kami mencatat data teknis yang umum, seperti alamat IP, jenis peramban, waktu akses, dan halaman yang dibuka, untuk menjaga keamanan dan kinerja situs. Kami tidak memakai layanan analitik atau iklan yang melacak Anda.',
    },
    {
      jenis: 'p',
      teks: 'Kami tidak meminta data pribadi yang bersifat spesifik, seperti data kesehatan atau biometrik, melalui form ini. Mohon tidak mencantumkannya pada kolom pesan.',
    },
    {
      jenis: 'h2',
      teks: '3. Tujuan penggunaan data',
    },
    {
      jenis: 'p',
      teks: 'Kami menggunakan data Anda untuk:',
    },
    {
      jenis: 'ol',
      butir: [
        'Menanggapi permintaan konsultasi dan menghubungi Anda.',
        'Menjajaki kebutuhan dan menyusun usulan kerja sama.',
        'Mengelola hubungan dengan calon Klien dan Klien.',
        'Menjaga keamanan dan kinerja situs.',
        'Memenuhi kewajiban hukum, bila ada.',
      ],
    },
    {
      jenis: 'p',
      teks: 'Kami tidak memakai data Anda untuk mengirim newsletter atau materi pemasaran tanpa persetujuan terpisah dari Anda.',
    },
    {
      jenis: 'p',
      teks: 'Kami tidak menjual data pribadi Anda.',
    },
    {
      jenis: 'h2',
      teks: '4. Dasar pemrosesan',
    },
    {
      jenis: 'p',
      teks: 'Kami memproses data Anda berdasarkan **persetujuan yang sah** yang Anda berikan dengan mencentang kotak persetujuan pada form. Untuk komunikasi lanjutan dalam rangka penjajakan atau pelaksanaan kerja sama, dasar pemrosesan dapat pula berupa **pemenuhan kewajiban perjanjian** atau **kepentingan yang sah**, sebagaimana dimungkinkan UU PDP.',
    },
    {
      jenis: 'h2',
      teks: '5. Pihak yang dapat menerima data',
    },
    {
      jenis: 'p',
      teks: 'Data Anda dapat diakses oleh:',
    },
    {
      jenis: 'ul',
      butir: [
        'Tim RISE yang berwenang menangani permintaan konsultasi (Admin);',
        'Penyedia layanan teknologi yang membantu kami mengoperasikan situs, seperti hosting, email, dan analitik;',
        'Pihak berwenang, bila diwajibkan oleh peraturan perundang-undangan.',
      ],
    },
    {
      jenis: 'p',
      teks: 'Penyedia layanan hanya boleh memakai data untuk keperluan yang kami tetapkan.',
    },
    {
      jenis: 'p',
      teks: 'Data dapat disimpan atau diproses oleh penyedia layanan teknologi di dalam maupun di luar wilayah Indonesia. Bila di luar Indonesia, kami memastikan tingkat pelindungan data yang setara atau lebih tinggi sesuai UU PDP.',
    },
    {
      jenis: 'h2',
      teks: '6. Masa simpan',
    },
    {
      jenis: 'p',
      teks: 'Data Lead disimpan selama 24 bulan sejak kontak terakhir atau selama diperlukan untuk tujuan di atas. Setelah itu, data kami hapus atau anonimkan, kecuali peraturan mewajibkan penyimpanan lebih lama.',
    },
    {
      jenis: 'h2',
      teks: '7. Keamanan data',
    },
    {
      jenis: 'p',
      teks: 'Kami menerapkan langkah teknis dan organisasi yang wajar untuk melindungi data Anda dari akses, pengubahan, atau pengungkapan tanpa izin. Akses ke data Lead dibatasi hanya untuk Admin yang berwenang.',
    },
    {
      jenis: 'p',
      teks: 'Bila terjadi kegagalan pelindungan data pribadi, kami akan menyampaikan pemberitahuan tertulis kepada Anda dan lembaga terkait paling lambat 3 x 24 jam, sesuai ketentuan UU PDP.',
    },
    {
      jenis: 'h2',
      teks: '8. Hak Anda sebagai subjek data pribadi',
    },
    {
      jenis: 'p',
      teks: 'Sesuai UU PDP, Anda berhak untuk:',
    },
    {
      jenis: 'ul',
      butir: [
        'Mendapatkan informasi tentang kejelasan identitas, dasar hukum, tujuan, dan akuntabilitas pihak yang meminta data;',
        'Melengkapi dan memperbarui data pribadi Anda;',
        'Mengakses dan memperoleh salinan data pribadi Anda;',
        'Mengakhiri pemrosesan, menghapus, dan/atau memusnahkan data pribadi Anda;',
        'Menarik kembali persetujuan yang telah diberikan;',
        'Mengajukan keberatan atas pemrosesan tertentu, serta menunda atau membatasi pemrosesan;',
        'Menggugat dan menerima ganti rugi atas pelanggaran pemrosesan data, sesuai peraturan.',
      ],
    },
    {
      jenis: 'p',
      teks: '**Cara menggunakan hak Anda:** kirim permintaan ke business@rise-reformia.id dengan menyebutkan nama dan alamat email yang Anda gunakan pada form. Kami akan menindaklanjutinya paling lambat 3 x 24 jam sejak permintaan diterima, sesuai UU PDP.',
    },
    {
      jenis: 'p',
      teks: 'Menarik persetujuan tidak memengaruhi pemrosesan yang sudah berlangsung sebelumnya.',
    },
    {
      jenis: 'h2',
      teks: '9. Cookie',
    },
    {
      jenis: 'p',
      teks: 'Situs ini tidak memakai cookie untuk analitik atau iklan, dan pengunjung umum tidak menerima cookie dari kami. Cookie hanya dipakai untuk menjaga sesi masuk tim RISE di halaman pengelolaan situs, dan cookie itu diperlukan agar fitur tersebut berfungsi. Anda dapat menghapus atau memblokir cookie lewat pengaturan peramban.',
    },
    {
      jenis: 'h2',
      teks: '10. Tautan ke situs lain',
    },
    {
      jenis: 'p',
      teks: 'Situs ini dapat memuat tautan ke situs pihak lain, termasuk WhatsApp. Kebijakan privasi pihak tersebut berlaku di luar kendali kami.',
    },
    {
      jenis: 'h2',
      teks: '11. Perubahan kebijakan',
    },
    {
      jenis: 'p',
      teks: 'Kami dapat memperbarui kebijakan ini. Perubahan penting akan kami tandai di halaman ini dengan tanggal pembaruan terbaru.',
    },
    {
      jenis: 'h2',
      teks: '12. Hubungi kami',
    },
    {
      jenis: 'p',
      teks: 'Pertanyaan atau permintaan terkait data pribadi dapat disampaikan ke:',
    },
    {
      jenis: 'ul',
      butir: ['Email: business@rise-reformia.id', 'Alamat: Ged. Bintaro Business Center, Jl. RC Veteran No. 1-i, RT 001/RW 003, Kel. Bintaro, Kec. Pesanggrahan, Jakarta Selatan 12330'],
    },
  ],
}
