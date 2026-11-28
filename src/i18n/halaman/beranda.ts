// Copy Beranda dari desain redesign docs/rise-reformia.pen (SOH-353).
export const beranda = {
  meta: {
    title: 'RISE | Konsultan Manajemen, Bisnis, dan SDM',
    description:
      'RISE adalah mitra strategis bagi HR, direksi, dan pemilik bisnis: konsultasi manajemen, konsultasi bisnis, jasa psikologi industri dan organisasi, serta pelatihan dan pengembangan.',
  },
  hero: {
    label: 'Human Insight. Business Impact.',
    judul: 'Pertumbuhan bisnis yang berkelanjutan berawal dari organisasi yang tertata,',
    judulLanjutan: 'dikelola dengan efektif, dan didukung oleh SDM yang kompeten.',
    pengantar:
      'RISE adalah mitra strategis bagi HR, Direksi, dan pemilik bisnis dalam membangun organisasi yang efektif dan bisnis yang berkelanjutan melalui solusi terintegrasi di bidang strategi, organisasi, pengelolaan dan pengembangan SDM, serta pengembangan bisnis dan kapabilitas tim.',
    ctaUtama: 'Diskusi awal gratis',
    ctaKedua: 'Kenali layanan kami',
    foto: {
      src: '/foto/beranda-hero.jpg',
      alt: 'Konsultan mempresentasikan rencana di papan tulis kepada tim yang duduk di sekeliling meja',
    },
  },
  // Kalimat pendamping angka pengalaman Klien (angkanya dari CMS).
  keteranganJumlahKlien: 'organisasi swasta, BUMN, dan institusi pemerintah pernah didampingi konsultan RISE.',
  sorotan: [
    { judul: 'Empat layanan, satu mitra', isi: 'Manajemen, psikologi I/O, bisnis, dan pengembangan SDM.' },
    { judul: 'Dimulai dari memahami kondisi Anda', isi: 'Rekomendasi disusun dari konteks organisasi Anda.' },
    { judul: 'Diskusi awal untuk memahami kebutuhan', isi: 'Tanpa biaya, tanpa komitmen.' },
  ],
  layanan: {
    label: 'Layanan kami',
    judul: 'Empat layanan, satu mitra untuk setiap tantangan organisasi.',
    pengantar:
      'Setiap organisasi memiliki kebutuhan dan tantangan yang unik. Temukan layanan yang tepat untuk organisasi Anda, atau diskusikan tantangan yang sedang dihadapi bersama RISE. Kami siap membantu memetakan kebutuhan dan merumuskan solusi yang relevan.',
    labelTab: 'Pilih layanan',
    ragu: { tanya: 'Belum yakin layanan mana yang tepat?', tautan: 'Ceritakan situasinya, kami bantu memetakan' },
    lihatDetail: 'Lihat detail layanan',
    labelLingkup: 'Lingkup layanan',
    panel: {
      'konsultasi-manajemen': {
        tagline: 'Menyatukan arah, menggerakkan organisasi.',
        deskripsi:
          'Membantu organisasi merumuskan strategi, membangun struktur yang efektif, dan menyederhanakan proses bisnis agar seluruh elemen organisasi bergerak selaras dalam mencapai tujuan bisnis.',
        lingkup: [
          'Strategi & Rencana Kerja',
          'Struktur & Desain Organisasi',
          'Proses Bisnis',
          'Prosedur & Indikator Kinerja',
          'Manajemen Perubahan',
        ],
      },
      'konsultasi-bisnis': {
        tagline: 'Usaha Anda telah berkembang. Saatnya menata bisnis untuk tumbuh lebih jauh.',
        deskripsi:
          'Konsultasi Bisnis RISE mendampingi pemilik dan pengelola usaha dalam memperkuat pengelolaan bisnis, membangun sistem yang lebih efektif, serta merumuskan langkah pengembangan yang realistis dan berkelanjutan.',
        lingkup: [
          'Model Bisnis & Pasar',
          'Rencana Pengembangan Usaha',
          'Pengelolaan Tim & Organisasi',
          'Indikator Kinerja Usaha',
          'Kesiapan Pengembangan Usaha',
        ],
      },
      'psikologi-industri-organisasi': {
        tagline: 'Keputusan SDM yang lebih objektif dan berbasis data.',
        deskripsi:
          'Membantu praktisi HR dan jajaran manajemen mengambil keputusan terkait SDM melalui pendekatan psikologi yang ilmiah dan berbasis data, mencakup asesmen, rekrutmen, serta pengembangan SDM.',
        lingkup: [
          'Asesmen Kandidat',
          'Asesmen Karyawan',
          'Dukungan Proses Rekrutmen',
          'Pengembangan SDM Berbasis Asesmen',
          'Diagnosis Organisasi',
        ],
      },
      'pelatihan-pengembangan': {
        tagline: 'Dari pembelajaran menuju perubahan nyata di tempat kerja.',
        deskripsi:
          'RISE merancang dan mengembangkan program pelatihan serta pengembangan kompetensi yang disesuaikan dengan kebutuhan organisasi, untuk meningkatkan kapabilitas individu dan efektivitas tim.',
        lingkup: [
          'Analisis Kebutuhan Pelatihan',
          'Kepemimpinan & Manajerial',
          'Interpersonal & Kerja Sama Tim',
          'Talenta & Calon Pemimpin',
          'Pemetaan Kompetensi',
        ],
      },
    },
    // Foto panel sama dengan hero halaman Layanan masing-masing (docs/brand/foto.md).
    altFoto: {
      'konsultasi-manajemen': 'Catatan tempel warna-warni berisi gagasan tim',
      'konsultasi-bisnis': 'Pemilik toko pakaian tersenyum di tokonya',
      'psikologi-industri-organisasi': 'Karyawan bekerja di meja kantor yang lapang',
      'pelatihan-pengembangan': 'Peserta mengikuti sesi pelatihan di ruang kelas',
    },
  },
  persoalan: {
    label: 'Apakah ini terasa familiar?',
    judul: 'Tantangan yang sering kami temui di lapangan.',
    penutup: 'Satu percakapan bisa menjadi awal dari solusi yang tepat.',
    cta: 'Ceritakan situasi Anda',
    butir: [
      {
        label: 'Tim',
        isi: 'Pertumbuhan tim belum sepenuhnya diikuti dengan penataan alur kerja, pembagian peran, dan kejelasan tanggung jawab.',
      },
      {
        label: 'Rekrutmen',
        isi: 'Proses rekrutmen telah berjalan, tetapi kesesuaian kandidat dengan tuntutan jabatan dan kebutuhan organisasi belum dapat dipastikan secara optimal.',
      },
      {
        label: 'Kepemimpinan',
        isi: 'Bisnis terus berkembang, sementara pengambilan keputusan dan pengelolaan operasional masih terpusat pada pemilik usaha.',
      },
      {
        label: 'Pelatihan',
        isi: 'Pelatihan telah diberikan, tetapi penerapan pengetahuan dan keterampilan baru dalam pekerjaan belum optimal.',
      },
    ],
  },
  alasan: {
    label: 'Mengapa bermitra dengan RISE',
    judul: 'Konsultasi bukan sekadar laporan. Kami bekerja bersama Anda sampai solusinya nyata.',
    bukti:
      'Konsultan RISE berpengalaman menangani proyek manajemen dan bisnis untuk perusahaan swasta nasional dan multinasional, BUMN, serta lembaga pemerintah.',
    // Nama pilar dibiarkan berbahasa Inggris, sesuai desain.
    pilar: [
      {
        judul: 'Multidisciplinary Expertise',
        isi: 'Pendekatan lintas disiplin yang mengintegrasikan manajemen, psikologi, dan bisnis untuk memahami persoalan organisasi secara menyeluruh.',
      },
      {
        judul: 'Evidence-Based Solutions',
        isi: 'Rekomendasi berdasarkan analisis, data, dan pendekatan ilmiah untuk keputusan yang lebih objektif dan tepat sasaran.',
      },
      {
        judul: 'Tailored to Your Needs',
        isi: 'Solusi dirancang berdasarkan karakteristik, tantangan, dan kebutuhan spesifik setiap organisasi, bukan pendekatan seragam.',
      },
      {
        judul: 'Practical & Sustainable Impact',
        isi: 'Solusi realistis yang dapat diterapkan dan berdampak nyata bagi efektivitas organisasi serta pertumbuhan bisnis.',
      },
    ],
  },
  klien: {
    label: 'Pengalaman konsultan RISE',
    judul: 'Dipercaya organisasi lintas sektor.',
    pengantar:
      'Para konsultan RISE telah menangani proyek untuk perusahaan swasta nasional dan multinasional, BUMN, serta lembaga pemerintah.',
    labelSektor: 'Jumlah organisasi per sektor',
    labelLogo: 'Sebagian organisasi yang pernah didampingi',
    keteranganLogo: (jumlah: string) =>
      `Sebagian dari ${jumlah} organisasi yang pernah didampingi konsultan RISE. Logo adalah milik masing-masing organisasi.`,
  },
  alur: {
    label: 'Alur kerja sama',
    judul: 'Wujudkan perubahan bersama RISE',
    langkah: [
      {
        judul: 'Sampaikan kebutuhan Anda',
        isi: 'Isi formulir atau hubungi RISE melalui WhatsApp.',
        // Dipakai selama nomor WhatsApp di Pengaturan Situs kosong.
        isiTanpaWhatsapp: 'Isi formulir atau hubungi RISE lewat email atau telepon.',
      },
      { judul: 'Diskusi awal', isi: 'Mendengar situasi Anda dan mengidentifikasi area yang memerlukan pendampingan.' },
      { judul: 'Usulan pendampingan', isi: 'RISE menyampaikan ruang lingkup, pendekatan, dan tahapan kerja.' },
      { judul: 'Kesepakatan kerja sama', isi: 'Menyepakati cakupan pekerjaan, jadwal, dan mekanisme pelaksanaan.' },
      { judul: 'Pelaksanaan proyek', isi: 'RISE memulai proses pendampingan sesuai kesepakatan.' },
    ],
  },
  testimoni: { judul: 'Kata Klien kami' },
  penutup: {
    judul: 'Awali langkah Anda bersama RISE',
    isi: 'Ceritakan tantangan dan kebutuhan organisasi Anda. Tim RISE siap mendengarkan, memahami situasi, dan membantu mengidentifikasi langkah awal serta arah solusi yang paling tepat.',
    ctaUtama: 'Jadwalkan diskusi awal',
  },
}
