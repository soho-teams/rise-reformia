// Copy Tentang Kami dari desain redesign docs/rise-reformia.pen (SOH-356). Bagian Keunggulan RISE
// memakai teks yang sama dengan Mengapa RISE di Beranda (beranda.alasan), kecuali labelnya.
import type { NamaIkon } from '@/components/ikon'

export const tentangKami = {
  meta: {
    title: 'Tentang RISE | Reformia Inspirasi Semesta',
    description:
      'RISE (Reformia Inspirasi Semesta) adalah mitra bagi organisasi dan pelaku usaha untuk menata, mengembangkan, dan mendorong pertumbuhan. Kenali makna nama, visi, misi, dan nilai kami.',
  },
  judul: ['Human Insight.', 'Business Impact.'],
  pengantar:
    'RISE merupakan singkatan dari Reformia Inspirasi Semesta. Kami hadir sebagai mitra bagi organisasi dan pelaku usaha untuk menata, mengembangkan, dan mendorong pertumbuhan melalui arah dan langkah yang tepat.',
  foto: { src: '/foto/tentang-kami.jpg', alt: 'Konsultan RISE memaparkan data kepada peserta yang duduk di ruang rapat' },
  maknaNama: {
    label: 'Makna nama',
    judul: 'Reformia Inspirasi Semesta',
    pengantar: 'Tiga kata yang menjadi dasar cara RISE bekerja bersama setiap organisasi.',
    kata: [
      {
        awal: 'R',
        sisa: 'eformia',
        judul: 'Pembaharuan dan Transformasi',
        isi: 'Keberanian untuk mengevaluasi, memperbarui, dan menata kembali cara kerja demi menciptakan hasil yang lebih baik.',
      },
      {
        awal: 'I',
        sisa: 'nspirasi',
        judul: 'Semangat untuk Bertumbuh',
        isi: 'Energi dan gagasan yang menggerakkan individu dan organisasi untuk terus belajar, berkembang, dan mencapai potensi terbaiknya.',
      },
      {
        awal: 'S',
        sisa: 'emesta',
        judul: 'Perspektif yang Menyeluruh',
        isi: 'Cara pandang yang mencakup seluruh aspek organisasi dan setiap individu di dalamnya, sebagai satu kesatuan yang saling terhubung.',
      },
    ],
  },
  cerita: {
    label: 'Cerita RISE',
    kutipan:
      'Kemajuan organisasi tidak dapat dibangun hanya dengan memperbaiki satu aspek, melainkan melalui sinergi antara strategi, sistem, proses, dan SDM.',
    sinergi: ['Strategi', 'Sistem', 'Proses', 'SDM'],
    babak: [
      {
        label: 'Tantangan',
        ikon: 'search',
        judul: 'Mengetahui tujuan saja tidak selalu cukup.',
        isi: 'Setiap organisasi memiliki tujuan dan aspirasi yang ingin dicapai. Namun, mengetahui tujuan saja tidak selalu cukup untuk menentukan langkah yang tepat. Strategi yang telah dirumuskan belum tentu terimplementasi secara konsisten, potensi SDM belum sepenuhnya berkembang, dan proses kerja terkadang belum mendukung pertumbuhan bisnis secara optimal.',
      },
      {
        label: 'Kehadiran RISE',
        ikon: 'puzzle',
        judul: 'Satu mitra, empat keahlian yang terintegrasi.',
        isi: 'Di sinilah RISE hadir. Dengan mengintegrasikan konsultasi manajemen, psikologi industri dan organisasi, konsultasi bisnis, serta pelatihan dan pengembangan, RISE membantu organisasi memahami tantangan, merancang solusi, dan mewujudkan perbaikan yang berdampak nyata.',
      },
      {
        label: 'Fondasi kami',
        ikon: 'graduation-cap',
        judul: 'Didirikan oleh praktisi dan konsultan.',
        isi: 'RISE didirikan oleh para profesional yang berpengalaman sebagai praktisi dan konsultan manajemen dan bisnis di berbagai industri, termasuk di firma konsultan global dan institusi pendidikan terkemuka. Rekomendasi kami kuat secara konseptual, sekaligus praktis dan dapat diimplementasikan.',
      },
    ] as { label: string; ikon: NamaIkon; judul: string; isi: string }[],
  },
  visi: {
    label: 'Visi',
    isi: 'Menjadi mitra strategis terpercaya bagi organisasi dan pelaku usaha di Indonesia dalam membangun organisasi yang efektif, produktif, adaptif, dan berkelanjutan.',
    kataKunci: ['Efektif', 'Produktif', 'Adaptif', 'Berkelanjutan'],
  },
  misi: {
    label: 'Misi',
    butir: [
      {
        judul: 'Solusi yang disesuaikan',
        isi: 'Menghadirkan solusi dan pendampingan yang disesuaikan dengan karakteristik, kebutuhan, serta tantangan nyata setiap organisasi.',
      },
      {
        judul: 'Keahlian yang terintegrasi',
        isi: 'Mengintegrasikan keahlian manajemen, bisnis, psikologi, dan teknologi untuk menghasilkan solusi yang komprehensif, inovatif, dan berorientasi pada penciptaan nilai bisnis.',
      },
      {
        judul: 'Kapabilitas yang berkelanjutan',
        isi: 'Memperkuat kapabilitas organisasi dan SDM melalui transfer pengetahuan, pengembangan kompetensi, serta pendampingan implementasi untuk perubahan dan peningkatan kinerja yang berkelanjutan.',
      },
    ],
  },
  nilai: {
    label: 'Nilai-nilai perusahaan',
    judul: 'Nilai yang kami pegang',
    ringkas: 'Relevance · Integrity · Synergy · Empathy · Sustainability',
    // Nama nilai berbahasa Inggris membentuk akronim RISES, dengan padanan Indonesia di bawahnya.
    butir: [
      {
        huruf: 'R',
        nama: 'Relevance',
        padanan: 'Relevansi',
        isi: 'Menghadirkan solusi yang relevan, kontekstual, dan sesuai dengan kebutuhan serta tantangan nyata setiap klien.',
      },
      {
        huruf: 'I',
        nama: 'Integrity',
        padanan: 'Integritas',
        isi: 'Menjunjung tinggi kejujuran, objektivitas, profesionalisme, dan tanggung jawab dalam setiap tindakan dan keputusan.',
      },
      {
        huruf: 'S',
        nama: 'Synergy',
        padanan: 'Sinergi dan Kolaborasi',
        isi: 'Membangun kolaborasi yang saling melengkapi, di dalam tim maupun bersama klien, untuk menghasilkan solusi dan nilai yang lebih besar.',
      },
      {
        huruf: 'E',
        nama: 'Empathy',
        padanan: 'Empati',
        isi: 'Memahami perspektif, kebutuhan, dan tantangan klien serta menghargai setiap individu dalam membangun hubungan kerja yang saling percaya.',
      },
      {
        huruf: 'S',
        nama: 'Sustainability',
        padanan: 'Keberlanjutan',
        isi: 'Terus belajar, beradaptasi, dan mengembangkan kapabilitas untuk menciptakan nilai tambah serta dampak positif yang berkelanjutan.',
      },
    ],
  },
  keunggulan: { label: 'Keunggulan RISE' },
  konsultan: {
    judul: 'Orang-orang di balik RISE',
    pengantar:
      'Di balik setiap pendampingan ada Konsultan yang mendengarkan, menganalisis, dan menyusun rekomendasi bersama Anda.',
  },
}
