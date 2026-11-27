// Copy empat halaman Layanan dari desain redesign docs/rise-reformia.pen (SOH-354). Jawaban FAQ
// yang tidak ada di desain diambil dari copy sebelumnya. `penanda` hanya tampil di staging.
import type { NamaIkon } from '@/components/ikon'
import type { SlugLayanan } from '@/layanan'

type Butir = { judul: string; isi: string }
type ButirBerikon = Butir & { ikon: NamaIkon }

export type HalamanLayanan = {
  meta: { title: string; description: string }
  judul: string
  pengantar: string
  foto: { src: string; alt: string }
  /** Nama singkat lima lingkup untuk strip di bawah hero. */
  lingkupSingkat: string[]
  tanda: { judul: string; pengantar: string; butir: ButirBerikon[] }
  lingkup: {
    label: string
    judul: string
    pengantar: string
    butir: ButirBerikon[]
    tema?: { judul: string; butir: string[] }
  }
  hasil: { judul: string; butir: Butir[]; catatan: string }
  /** Format pendampingan, tampil di bawah Pendekatan. */
  format?: { label: string; butir: { label: string; ikon: NamaIkon }[] }
  /** Kartu jaminan mutu, tampil di bawah Pendekatan. */
  jaminan?: ButirBerikon[]
  faq: ({ tanya: string; jawab: string } | { tanya: string; penanda: string })[]
  penutup: Butir
  pesanWhatsapp: string
}

/** Teks yang sama di keempat halaman Layanan. */
export const layananBersama = {
  ctaUtama: 'Diskusi awal gratis',
  ctaPenutup: 'Jadwalkan diskusi awal',
  labelLingkupSingkat: 'Lingkup layanan',
  tanda: { label: 'Kapan Anda membutuhkannya', ctaJudul: 'Satu atau lebih terasa familiar?', ctaTautan: 'Diskusikan bersama RISE' },
  hasil: { label: 'Hasil yang diharapkan' },
  pendekatan: {
    label: 'Pendekatan kami',
    judul: 'Bagaimana RISE bekerja?',
    pengantar:
      'RISE percaya setiap organisasi memiliki karakteristik dan kebutuhan yang unik. Kami bekerja bersama Anda, mulai dari memahami tantangan hingga merancang dan menerapkan solusi yang memberikan dampak nyata.',
    // Nama tahap berbahasa Inggris sesuai desain, dengan padanan Indonesia di bawahnya.
    langkah: [
      {
        nama: 'Understand',
        padanan: 'Memahami',
        ikon: 'search',
        isi: 'Memahami kondisi, tantangan, kebutuhan, dan tujuan organisasi melalui diskusi, pengumpulan informasi, serta diagnosis awal.',
      },
      {
        nama: 'Analyze',
        padanan: 'Menganalisis',
        ikon: 'scan-search',
        isi: 'Mengidentifikasi akar permasalahan dan memetakan kesenjangan antara kondisi aktual dan kondisi yang diharapkan.',
      },
      {
        nama: 'Design',
        padanan: 'Merancang',
        ikon: 'pencil-ruler',
        isi: 'Merumuskan strategi dan solusi yang relevan, realistis, serta sesuai kapasitas dan prioritas organisasi.',
      },
      {
        nama: 'Implement',
        padanan: 'Menerapkan',
        ikon: 'rocket',
        isi: 'Mendampingi penerapan solusi melalui fasilitasi, pengembangan kapabilitas, dan transfer pengetahuan.',
      },
      {
        nama: 'Refine',
        padanan: 'Mengevaluasi',
        ikon: 'refresh-ccw',
        isi: 'Mengevaluasi hasil, mengukur kemajuan, dan mengidentifikasi perbaikan lanjutan untuk dampak berkelanjutan.',
      },
    ] as { nama: string; padanan: string; ikon: NamaIkon; isi: string }[],
  },
  faq: { label: 'FAQ', judul: 'Pertanyaan yang sering diajukan', tautan: 'Punya pertanyaan lain? Hubungi kami' },
}

export const halamanLayanan: Record<SlugLayanan, HalamanLayanan> = {
  'konsultasi-manajemen': {
    meta: {
      title: 'Konsultasi Manajemen: Strategi & Struktur Organisasi | RISE',
      description:
        'Pendampingan merumuskan strategi, membangun struktur organisasi yang efektif, dan mengoptimalkan proses bisnis untuk direksi dan HR. Diskusi awal gratis dengan RISE.',
    },
    judul: 'Menyatukan arah, menggerakkan organisasi.',
    pengantar:
      'Layanan Konsultasi Manajemen RISE membantu jajaran direksi dan praktisi HR merumuskan strategi, membangun struktur organisasi yang efektif, serta mengoptimalkan proses bisnis untuk meningkatkan kinerja dan efektivitas organisasi.',
    foto: { src: '/foto/layanan-konsultasi-manajemen.jpg', alt: '' },
    lingkupSingkat: [
      'Strategi & Rencana Kerja',
      'Struktur & Desain Organisasi',
      'Proses Bisnis',
      'Prosedur & Indikator Kinerja',
      'Manajemen Perubahan',
    ],
    tanda: {
      judul: 'Tanda-tanda organisasi perlu ditata ulang.',
      pengantar: 'Jika beberapa situasi di bawah ini terasa familiar, mungkin saatnya organisasi Anda ditata kembali.',
      butir: [
        {
          ikon: 'split',
          judul: 'Strategi belum selaras',
          isi: 'Strategi perusahaan telah dirumuskan, tetapi belum dipahami dan diterjemahkan secara selaras oleh setiap bagian organisasi.',
        },
        {
          ikon: 'users',
          judul: 'Peran dan tanggung jawab tidak jelas',
          isi: 'Pembagian peran dan tanggung jawab antarbagian masih tumpang tindih atau belum terdefinisi dengan jelas.',
        },
        {
          ikon: 'git-pull-request-arrow',
          judul: 'Pengambilan keputusan tidak efisien',
          isi: 'Keputusan operasional yang sederhana harus melalui terlalu banyak jenjang persetujuan.',
        },
        {
          ikon: 'network',
          judul: 'Struktur tidak lagi sesuai',
          isi: 'Pertumbuhan perusahaan membuat struktur organisasi yang ada tidak lagi sesuai dengan kebutuhan dan kompleksitas bisnis.',
        },
        {
          ikon: 'user-round',
          judul: 'Ketergantungan pada individu',
          isi: 'Proses kerja masih bergantung pada individu tertentu, sementara sistem dan prosedur kerja belum berjalan optimal.',
        },
      ],
    },
    lingkup: {
      label: 'Scope of services',
      judul: 'Lingkup layanan RISE',
      pengantar:
        'Setiap pendampingan disusun sesuai kebutuhan. Lingkup dapat dipilih satu per satu atau dipadukan menjadi satu program.',
      butir: [
        {
          ikon: 'target',
          judul: 'Strategi dan Rencana Kerja Organisasi',
          isi: 'Perumusan dan penyempurnaan strategi serta rencana kerja organisasi untuk memastikan keselarasan dengan tujuan bisnis.',
        },
        {
          ikon: 'network',
          judul: 'Struktur dan Desain Organisasi',
          isi: 'Perancangan dan penataan struktur organisasi, termasuk kejelasan pembagian peran, tanggung jawab, dan kewenangan.',
        },
        {
          ikon: 'workflow',
          judul: 'Proses Bisnis',
          isi: 'Pemetaan, analisis, dan penyempurnaan proses bisnis untuk meningkatkan efektivitas dan efisiensi operasional.',
        },
        {
          ikon: 'clipboard-check',
          judul: 'Prosedur Kerja dan Indikator Kinerja',
          isi: 'Pengembangan prosedur kerja dan indikator kinerja sebagai pedoman pelaksanaan serta pengukuran pencapaian organisasi.',
        },
        {
          ikon: 'refresh-cw',
          judul: 'Manajemen Perubahan Organisasi',
          isi: 'Pendampingan dalam proses perubahan organisasi untuk memastikan transisi berjalan efektif dan berkelanjutan.',
        },
      ],
    },
    hasil: {
      judul: 'Setelah proses pendampingan, organisasi Anda diharapkan memiliki:',
      butir: [
        {
          judul: 'Keselarasan Arah dan Prioritas',
          isi: 'Arah strategis dan prioritas yang dipahami serta dijalankan secara selaras di seluruh tingkatan organisasi.',
        },
        { judul: 'Kejelasan Struktur dan Peran', isi: 'Struktur organisasi, pembagian peran, dan tanggung jawab yang jelas.' },
        { judul: 'Proses Kerja yang Efektif', isi: 'Proses kerja yang lebih sederhana, efisien, dan terdokumentasi dengan baik.' },
        {
          judul: 'Indikator Pengukuran Kinerja',
          isi: 'Indikator dan tolok ukur yang jelas untuk memantau serta mengevaluasi kemajuan organisasi.',
        },
      ],
      catatan:
        'Hasil pendampingan bergantung pada kondisi, kebutuhan, dan komitmen organisasi dalam menerapkan rekomendasi. RISE tidak menjanjikan hasil tertentu sebelum memahami kondisi dan tantangan organisasi Anda.',
    },
    faq: [
      {
        tanya: 'Apakah layanan ini hanya untuk perusahaan besar?',
        jawab:
          'Tidak. Layanan ini terbuka bagi berbagai jenis dan skala organisasi yang membutuhkan pendampingan. Melalui diskusi awal, RISE akan membantu memahami kebutuhan dan menentukan bentuk layanan yang paling sesuai.',
      },
      {
        tanya: 'Berapa lama proses pendampingan berlangsung?',
        jawab: 'Tergantung ruang lingkup dan kompleksitas persoalan. Kami akan menyampaikan perkiraan setelah diskusi awal.',
      },
      {
        tanya: 'Apakah layanan ini dapat dikombinasikan dengan layanan RISE lainnya?',
        jawab:
          'Bisa. Misalnya, penataan struktur dapat dilanjutkan dengan asesmen SDM atau program Pelatihan & Pengembangan.',
      },
    ],
    penutup: {
      judul: 'Mulai dari satu percakapan.',
      isi: 'Ceritakan kondisi dan tantangan organisasi Anda. RISE siap membantu mengidentifikasi kebutuhan dan menentukan langkah awal yang tepat.',
    },
    pesanWhatsapp: 'Halo RISE, saya tertarik dengan Layanan Konsultasi Manajemen dan ingin berdiskusi lebih lanjut.',
  },
  'konsultasi-bisnis': {
    meta: {
      title: 'Konsultasi Bisnis untuk Pemilik Usaha dan UMKM | RISE',
      description:
        'Pendampingan pemilik dan pengelola usaha untuk memperkuat pengelolaan bisnis, membangun sistem yang efektif, dan merumuskan langkah pengembangan yang realistis.',
    },
    judul: 'Usaha Anda telah berkembang. Saatnya menata bisnis untuk tumbuh lebih jauh.',
    pengantar:
      'Konsultasi Bisnis RISE mendampingi pemilik dan pengelola usaha dalam memperkuat pengelolaan bisnis, membangun sistem yang lebih efektif, serta merumuskan langkah pengembangan yang realistis dan berkelanjutan.',
    foto: { src: '/foto/layanan-konsultasi-bisnis.jpg', alt: '' },
    lingkupSingkat: [
      'Model Bisnis & Pasar',
      'Rencana Pengembangan Usaha',
      'Pengelolaan Tim & Organisasi',
      'Indikator Kinerja Usaha',
      'Kesiapan Pengembangan Usaha',
    ],
    tanda: {
      judul: 'Tantangan yang sering dihadapi pemilik usaha.',
      pengantar: 'Jika beberapa situasi di bawah ini terasa familiar, mungkin saatnya usaha Anda ditata untuk tumbuh lebih jauh.',
      butir: [
        {
          ikon: 'user-check',
          judul: 'Keputusan terpusat pada pemilik',
          isi: 'Pengambilan keputusan masih terpusat pada pemilik usaha, sehingga operasional dan pengembangan bisnis sulit berjalan secara mandiri.',
        },
        {
          ikon: 'chart-pie',
          judul: 'Sumber keuntungan belum jelas',
          isi: 'Penjualan terus berjalan, tetapi belum diketahui secara jelas produk, layanan, atau segmen pelanggan yang paling menguntungkan.',
        },
        {
          ikon: 'users',
          judul: 'Tim bertambah, sistem belum tertata',
          isi: 'Jumlah anggota tim bertambah, tetapi pembagian tugas, tanggung jawab, dan sistem kerja belum tertata dengan baik.',
        },
        {
          ikon: 'list-ordered',
          judul: 'Prioritas pengembangan belum jelas',
          isi: 'Peluang pengembangan bisnis semakin banyak, tetapi prioritas dan langkah strategis yang perlu diambil belum jelas.',
        },
        {
          ikon: 'wallet',
          judul: 'Keuangan usaha dan pribadi bercampur',
          isi: 'Keuangan usaha dan keuangan pribadi masih bercampur, sehingga kondisi keuangan dan profitabilitas bisnis sulit dipantau secara akurat.',
        },
      ],
    },
    lingkup: {
      label: 'How we can help',
      judul: 'Apa yang dapat kami bantu?',
      pengantar:
        'Pendampingan mencakup aspek pemasaran, keuangan, hingga pendampingan pembiayaan, disesuaikan dengan kondisi dan prioritas usaha Anda.',
      butir: [
        {
          ikon: 'store',
          judul: 'Model Bisnis dan Pasar',
          isi: 'Penajaman model bisnis, identifikasi target pasar, dan penentuan proposisi nilai usaha.',
        },
        {
          ikon: 'map',
          judul: 'Rencana Pengembangan Usaha',
          isi: 'Penyusunan rencana pengembangan usaha yang realistis dan sesuai dengan potensi serta prioritas bisnis.',
        },
        {
          ikon: 'users',
          judul: 'Pengelolaan Tim dan Organisasi',
          isi: 'Penataan struktur, pembagian peran dan tanggung jawab, serta aturan kerja untuk mendukung efektivitas tim.',
        },
        {
          ikon: 'gauge',
          judul: 'Indikator Kinerja Usaha',
          isi: 'Pengembangan indikator kinerja sederhana untuk memantau pencapaian dan kemajuan usaha.',
        },
        {
          ikon: 'trending-up',
          judul: 'Kesiapan Pengembangan Usaha',
          isi: 'Mempersiapkan usaha untuk berkembang melalui penguatan sistem kerja, pendelegasian, dan peningkatan kemandirian operasional.',
        },
      ],
    },
    hasil: {
      judul: 'Setelah proses pendampingan, pemilik usaha diharapkan memiliki:',
      butir: [
        {
          judul: 'Pemahaman Kondisi dan Arah Usaha',
          isi: 'Pemahaman yang lebih jelas mengenai kondisi usaha saat ini, potensi pengembangan, dan arah bisnis ke depan.',
        },
        {
          judul: 'Prioritas Pengembangan',
          isi: 'Prioritas pengembangan usaha yang teridentifikasi dan disepakati berdasarkan kebutuhan serta potensi bisnis.',
        },
        {
          judul: 'Kemandirian Operasional',
          isi: 'Tim dan sistem kerja yang lebih mandiri, sehingga operasional usaha tidak sepenuhnya bergantung pada pemilik.',
        },
        {
          judul: 'Rencana Tindak Lanjut',
          isi: 'Rencana tindak lanjut yang jelas, realistis, dan dapat diterapkan sesuai dengan kapasitas usaha.',
        },
      ],
      catatan:
        'RISE mengutamakan langkah pengembangan yang realistis, bertahap, dan konsisten, sehingga dapat diterapkan sesuai dengan kondisi dan kemampuan usaha.',
    },
    format: {
      label: 'Format pendampingan:',
      butir: [
        { label: 'Tatap muka', ikon: 'users-round' },
        { label: 'Daring', ikon: 'monitor' },
        { label: 'Berkala', ikon: 'calendar-sync' },
      ],
    },
    faq: [
      {
        tanya: 'Apakah layanan ini cocok untuk usaha yang masih berskala kecil?',
        jawab:
          'Ya. Layanan ini dirancang untuk membantu pemilik usaha dari berbagai skala, termasuk UMKM, dalam mengembangkan dan menata bisnisnya. Skala usaha bukanlah batasan untuk mendapatkan pendampingan; ruang lingkup layanan akan disesuaikan dengan kebutuhan dan kondisi usaha.',
      },
      {
        tanya: 'Apa perbedaan Konsultasi Bisnis dengan Konsultasi Manajemen?',
        jawab:
          'Konsultasi Manajemen berfokus pada penataan strategi, struktur, dan proses di organisasi. Konsultasi Bisnis berfokus pada pendampingan pemilik usaha dalam mengembangkan usahanya. Jika Anda ragu, pilih "Belum yakin / perlu diskusi" di formulir dan kami bantu menentukan.',
      },
      {
        tanya: 'Apakah RISE dapat menjamin peningkatan omzet usaha?',
        jawab:
          'Tidak ada konsultan yang dapat menjaminnya secara jujur. Yang kami tawarkan adalah analisis yang cermat dan langkah pengembangan yang jelas.',
      },
    ],
    penutup: {
      judul: 'Ceritakan perjalanan usaha Anda.',
      isi: 'Ceritakan apa yang telah Anda bangun, tantangan yang sedang dihadapi, dan ke mana Anda ingin membawa usaha Anda. RISE siap membantu menentukan langkah pengembangan yang tepat.',
    },
    pesanWhatsapp: 'Halo RISE, saya tertarik dengan Layanan Konsultasi Bisnis dan ingin berdiskusi lebih lanjut.',
  },
  'psikologi-industri-organisasi': {
    meta: {
      title: 'Jasa Psikologi Industri & Organisasi: Asesmen & SDM | RISE',
      description:
        'Asesmen, dukungan rekrutmen, pengembangan SDM, dan diagnosis organisasi berbasis psikologi agar keputusan SDM lebih objektif. Layanan RISE untuk HR dan manajemen.',
    },
    judul: 'Keputusan SDM yang lebih objektif dan berbasis data.',
    pengantar:
      'Layanan Psikologi Industri dan Organisasi RISE membantu praktisi HR dan jajaran manajemen mengambil keputusan terkait SDM melalui pendekatan psikologi yang ilmiah dan berbasis data, mencakup asesmen, rekrutmen, serta pengembangan SDM.',
    foto: { src: '/foto/layanan-psikologi-industri-organisasi.jpg', alt: '' },
    lingkupSingkat: [
      'Asesmen Kandidat',
      'Asesmen Karyawan',
      'Dukungan Proses Rekrutmen',
      'Pengembangan SDM Berbasis Asesmen',
      'Diagnosis Organisasi',
    ],
    tanda: {
      judul: 'Tanda-tanda organisasi membutuhkan pendekatan psikologi.',
      pengantar:
        'Jika beberapa situasi di bawah ini terasa familiar, pendekatan psikologi dapat membantu Anda mengambil keputusan SDM yang lebih tepat.',
      butir: [
        {
          ikon: 'user-search',
          judul: 'Ketepatan Rekrutmen',
          isi: 'Kandidat menunjukkan performa yang meyakinkan saat wawancara, tetapi kinerja setelah bergabung belum sesuai dengan harapan.',
        },
        {
          ikon: 'arrow-up-down',
          judul: 'Objektivitas Keputusan Karier',
          isi: 'Keputusan promosi atau mutasi karyawan belum didukung oleh pemetaan kompetensi dan potensi yang objektif.',
        },
        {
          ikon: 'log-out',
          judul: 'Tingginya Turnover Karyawan',
          isi: 'Tingkat turnover karyawan tinggi, tetapi faktor penyebabnya belum teridentifikasi secara jelas.',
        },
        {
          ikon: 'sparkles',
          judul: 'Pengembangan Talenta',
          isi: 'Karyawan berpotensi tinggi belum teridentifikasi secara sistematis dan belum mendapatkan pengembangan yang optimal.',
        },
        {
          ikon: 'users',
          judul: 'Dinamika dan Hubungan Kerja',
          isi: 'Dinamika dan interaksi dalam tim menunjukkan indikasi permasalahan, tetapi akar penyebabnya belum dapat dipahami secara jelas.',
        },
      ],
    },
    lingkup: {
      label: 'How can RISE help you',
      judul: 'Bagaimana RISE dapat membantu Anda?',
      pengantar: 'Fokus kami pada asesmen dan pengembangan SDM. RISE tidak melakukan pencarian kandidat (headhunting).',
      butir: [
        {
          ikon: 'clipboard-list',
          judul: 'Asesmen Kandidat',
          isi: 'Asesmen psikologi kandidat untuk mendukung proses rekrutmen dan seleksi.',
        },
        {
          ikon: 'id-card',
          judul: 'Asesmen Karyawan',
          isi: 'Asesmen karyawan untuk mendukung keputusan promosi, mutasi, dan pemetaan potensi.',
        },
        {
          ikon: 'file-search',
          judul: 'Dukungan Proses Rekrutmen',
          isi: 'Penyusunan profil jabatan, kriteria seleksi, serta pengembangan dan pelaksanaan wawancara terstruktur.',
        },
        {
          ikon: 'sprout',
          judul: 'Pengembangan SDM Berbasis Asesmen',
          isi: 'Perancangan program pengembangan SDM berdasarkan hasil asesmen dan kebutuhan pengembangan kompetensi.',
        },
        {
          ikon: 'activity',
          judul: 'Diagnosis Organisasi',
          isi: 'Pelaksanaan survei dan kajian kondisi organisasi, termasuk tingkat keterlibatan karyawan (employee engagement) dan iklim kerja (work climate).',
        },
      ],
    },
    hasil: {
      judul: 'Dasar yang lebih objektif untuk setiap keputusan SDM.',
      butir: [
        {
          judul: 'Gambaran Kompetensi dan Potensi',
          isi: 'Gambaran kompetensi dan potensi individu yang lebih objektif sebagai dasar pengambilan keputusan terkait SDM.',
        },
        {
          judul: 'Proses Seleksi yang Terstruktur',
          isi: 'Proses seleksi yang lebih sistematis, terstruktur, dan sesuai dengan persyaratan jabatan.',
        },
        { judul: 'Pemetaan Potensi Tim', isi: 'Pemetaan kekuatan, potensi, dan area pengembangan individu maupun tim.' },
        {
          judul: 'Rencana Pengembangan Berbasis Data',
          isi: 'Rencana pengembangan SDM yang disusun berdasarkan hasil asesmen dan kebutuhan pengembangan.',
        },
      ],
      catatan: 'Asesmen merupakan alat bantu pengambilan keputusan, bukan pengganti pertimbangan dan penilaian manajemen.',
    },
    jaminan: [
      {
        ikon: 'badge-check',
        judul: 'Psikolog profesional berlisensi',
        isi: 'Konsultan RISE merupakan psikolog profesional dengan kualifikasi akademik dari universitas terkemuka serta sertifikasi dan lisensi profesi yang relevan. Setiap perangkat dan metode asesmen dipilih sesuai karakteristik, konteks, dan kebutuhan organisasi.',
      },
      {
        ikon: 'shield-check',
        judul: 'Kerahasiaan terjaga',
        isi: 'Kami menjaga kerahasiaan seluruh hasil asesmen dan memastikan pengelolaan serta penyampaiannya dilakukan secara etis, profesional, dan sesuai dengan ketentuan yang berlaku.',
      },
    ],
    faq: [
      {
        tanya: 'Apakah asesmen sama dengan psikotes?',
        jawab:
          'Tidak. Psikotes merupakan salah satu metode yang dapat digunakan dalam proses asesmen. Layanan RISE memiliki cakupan yang lebih luas, mulai dari penentuan tujuan asesmen, pemilihan metode yang sesuai, interpretasi hasil, hingga penyusunan rekomendasi tindak lanjut.',
      },
      {
        tanya: 'Bagaimana kerahasiaan hasil asesmen dijaga?',
        jawab: 'Hasil asesmen dikelola secara rahasia dan hanya dibagikan kepada pihak yang berwenang sesuai kesepakatan.',
      },
      {
        tanya: 'Apakah layanan asesmen tersedia untuk jumlah peserta yang terbatas?',
        penanda: 'PERLU DATA RISE: ketentuan minimum peserta, jika ada',
      },
    ],
    penutup: {
      judul: 'Bicarakan kebutuhan SDM Anda.',
      isi: 'Ceritakan kebutuhan dan tantangan pengelolaan SDM yang sedang dihadapi. RISE siap membantu mengidentifikasi kebutuhan dan menentukan pendekatan asesmen atau pengembangan yang paling sesuai.',
    },
    pesanWhatsapp:
      'Halo RISE, saya tertarik dengan Layanan Jasa Psikologi Industri & Organisasi dan ingin berdiskusi lebih lanjut.',
  },
  'pelatihan-pengembangan': {
    meta: {
      title: 'Pelatihan & Pengembangan Kompetensi Karyawan | RISE',
      description:
        'Program pelatihan dan pengembangan kompetensi yang dirancang sesuai kebutuhan organisasi: analisis kebutuhan, kepemimpinan, kerja sama tim, dan talenta. Diskusi awal gratis.',
    },
    judul: 'Dari pembelajaran menuju perubahan nyata di tempat kerja.',
    pengantar:
      'RISE merancang dan mengembangkan program pelatihan serta pengembangan kompetensi yang disesuaikan dengan kebutuhan organisasi, untuk meningkatkan kapabilitas individu dan efektivitas tim.',
    foto: { src: '/foto/layanan-pelatihan-pengembangan.jpg', alt: '' },
    lingkupSingkat: [
      'Analisis Kebutuhan Pelatihan',
      'Kepemimpinan & Manajerial',
      'Interpersonal & Kerja Sama Tim',
      'Talenta & Calon Pemimpin',
      'Pemetaan Kompetensi',
    ],
    tanda: {
      judul: 'Ketika pelatihan belum menghasilkan perubahan.',
      pengantar: 'Jika beberapa situasi di bawah ini terasa familiar, mungkin saatnya program pelatihan Anda dirancang ulang.',
      butir: [
        {
          ikon: 'repeat',
          judul: 'Hasil belum diterapkan',
          isi: 'Pelatihan rutin diberikan, tetapi penerapan hasil pembelajaran dalam pekerjaan belum optimal.',
        },
        {
          ikon: 'file-text',
          judul: 'Materi kurang relevan',
          isi: 'Materi pelatihan kurang relevan dengan kebutuhan dan tantangan pekerjaan sehari-hari.',
        },
        {
          ikon: 'list-checks',
          judul: 'Kebutuhan belum dianalisis',
          isi: 'Kebutuhan pelatihan lebih banyak ditentukan berdasarkan permintaan, bukan hasil analisis kesenjangan kompetensi yang sistematis.',
        },
        {
          ikon: 'user-round-plus',
          judul: 'Pemimpin baru belum siap',
          isi: 'Atasan baru atau pemimpin tim belum memiliki bekal yang memadai untuk menjalankan peran kepemimpinan.',
        },
        {
          ikon: 'circle-dollar-sign',
          judul: 'Dampak belum terukur',
          isi: 'Anggaran pelatihan telah dialokasikan, tetapi efektivitas dan dampaknya terhadap kinerja belum terukur secara jelas.',
        },
      ],
    },
    lingkup: {
      label: 'How we can help',
      judul: 'Apa yang dapat kami bantu?',
      pengantar: 'Program dirancang sesuai kebutuhan, untuk satu tim hingga seluruh organisasi.',
      butir: [
        {
          ikon: 'search-check',
          judul: 'Analisis Kebutuhan Pelatihan',
          isi: 'Analisis kebutuhan pelatihan untuk mengidentifikasi kesenjangan kompetensi dan prioritas pengembangan.',
        },
        {
          ikon: 'crown',
          judul: 'Pengembangan Kepemimpinan dan Manajerial',
          isi: 'Program pelatihan untuk meningkatkan kapabilitas kepemimpinan dan manajerial.',
        },
        {
          ikon: 'handshake',
          judul: 'Keterampilan Interpersonal dan Kerja Sama Tim',
          isi: 'Pelatihan untuk meningkatkan keterampilan interpersonal, komunikasi, dan kolaborasi tim.',
        },
        {
          ikon: 'star',
          judul: 'Pengembangan Talenta dan Calon Pemimpin',
          isi: 'Program pengembangan bagi karyawan berpotensi tinggi dan calon pemimpin.',
        },
        {
          ikon: 'map',
          judul: 'Pemetaan dan Pengembangan Kompetensi',
          isi: 'Penyusunan peta kompetensi dan arah pengembangan untuk mendukung peningkatan kapabilitas SDM.',
        },
      ],
      tema: {
        judul: 'Tema pelatihan lainnya',
        butir: [
          'Total Rewards',
          'Performance Management System',
          'HR Business Partner',
          'Manajemen Karier, Talenta & Succession Planning',
        ],
      },
    },
    hasil: {
      judul: 'Setelah program, organisasi diharapkan memiliki:',
      butir: [
        {
          judul: 'Peningkatan Kompetensi',
          isi: 'Peserta memiliki pengetahuan dan keterampilan yang sesuai dengan kebutuhan peran dan tanggung jawab pekerjaannya.',
        },
        {
          judul: 'Penerapan Hasil Pembelajaran',
          isi: 'Perubahan perilaku dan kebiasaan kerja yang dapat diamati dalam pelaksanaan pekerjaan.',
        },
        {
          judul: 'Rencana Tindak Lanjut',
          isi: 'Rencana tindak lanjut yang jelas untuk memastikan penerapan dan keberlanjutan hasil pelatihan.',
        },
        {
          judul: 'Dasar Pengembangan Selanjutnya',
          isi: 'Dasar yang lebih terarah untuk mengidentifikasi kebutuhan dan merancang program pelatihan berikutnya.',
        },
      ],
      catatan:
        'Pelatihan dapat diselenggarakan secara tatap muka, daring, maupun kombinasi keduanya, sesuai kebutuhan dan kesepakatan bersama.',
    },
    faq: [
      {
        tanya: 'Apakah materi pelatihan dapat disesuaikan dengan industri kami?',
        jawab:
          'Ya. Materi dan metode pelatihan dirancang sesuai dengan karakteristik industri, konteks bisnis, serta kebutuhan dan tantangan organisasi Anda.',
      },
      {
        tanya: 'Apakah pelatihan dapat diselenggarakan untuk satu departemen saja?',
        jawab: 'Bisa. Ruang lingkup dapat disesuaikan, dari satu tim hingga seluruh organisasi.',
      },
      {
        tanya: 'Apakah pelatihan tersedia secara daring?',
        jawab:
          'Ya. Pelatihan dapat diselenggarakan secara tatap muka, daring, maupun kombinasi keduanya, sesuai kebutuhan dan kesepakatan bersama.',
      },
    ],
    penutup: {
      judul: 'Rancang pelatihan yang tepat sasaran.',
      isi: 'Sampaikan kebutuhan dan tantangan kompetensi tim Anda. RISE siap membantu merancang program pelatihan yang relevan dan sesuai dengan kebutuhan organisasi.',
    },
    pesanWhatsapp: 'Halo RISE, saya tertarik dengan Layanan Pelatihan & Pengembangan dan ingin berdiskusi lebih lanjut.',
  },
}
