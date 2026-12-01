import type { umum } from './umum'

/**
 * Teks umum bahasa Inggris, bentuknya sama persis dengan ./umum (bahasa Indonesia).
 * PERLU TINJAUAN RISE: draf terjemahan Soho (SOH-352), ditinjau tim RISE sebelum go-live.
 */
export const umumEn: typeof umum = {
  site: {
    name: 'RISE',
    legalName: 'Reformia Inspirasi Semesta',
    title: 'RISE | Reformia Inspirasi Semesta',
    altGambarOg: 'RISE, Reformia Inspirasi Semesta: Human Insight. Business Impact.',
    description:
      'RISE (Reformia Inspirasi Semesta) is a consulting firm for management, industrial and organizational psychology, business, and people development, serving organizations in Indonesia.',
  },
  halamanLayananUmum: {
    lokasiHalaman: 'Breadcrumb',
    chatWhatsapp: 'Chat on WhatsApp',
  },
  layanan: {
    'konsultasi-manajemen': 'Management Consulting',
    'konsultasi-bisnis': 'Business Consulting',
    'psikologi-industri-organisasi': 'Industrial & Organizational Psychology',
    'pelatihan-pengembangan': 'Training & Development',
  },
  layout: {
    lompat: 'Skip to main content',
    logoLabel: 'RISE, Home',
    navLabel: 'Main navigation',
    nav: {
      beranda: 'Home',
      layanan: 'Services',
      insight: 'Insights',
      tentangKami: 'About Us',
      kontak: 'Contact',
    },
    menu: 'Menu',
    cta: 'Schedule a consultation',
    ctaHeader: 'Contact us',
    dropdownLayanan: {
      judul: 'RISE offers 4 core services',
      deskripsi: {
        'konsultasi-manajemen': 'Strategy, structure, and business processes',
        'konsultasi-bisnis': 'Organizing and growing your business',
        'psikologi-industri-organisasi': 'Assessment, recruitment, and organizational diagnosis',
        'pelatihan-pengembangan': 'Competency programs tailored to your needs',
      },
    },
    bahasa: {
      label: 'Choose language',
      nama: { id: 'Bahasa Indonesia', en: 'English' },
    },
    keAtas: 'Back to top',
    tombolWhatsapp: 'Contact RISE on WhatsApp',
    footer: {
      tagline: 'Human Insight. Business Impact.',
      deskripsi: [
        'We are management and business consultants who combine strategic thinking, human capital expertise, and applied organizational behavior to help organizations unlock their potential, strengthen their capabilities, and achieve sustainable business performance.',
        'Our approach brings together a deep understanding of people, organizational dynamics, and business challenges to deliver solutions that are practical, impactful, and sustainable.',
      ],
      judulLayanan: 'Services',
      judulKontak: 'Contact',
      judulKantor: 'Office',
      mediaSosial: 'Social media',
      kebijakanPrivasi: 'Privacy Policy',
      hakCipta: (tahun: number) => `© ${tahun} PT Reformia Inspirasi Semesta`,
    },
  },
  insight: {
    meta: {
      title: 'Insights from the RISE Team | Strategy, People, and Business',
      description:
        'Articles by the RISE team on management, industrial and organizational psychology, business consulting, and competency development for HR leaders, executives, and business owners.',
    },
    metaDetail: (judul: string) => `${judul} | RISE Insights`,
    judul: 'Insights',
    subjudul: 'Articles from the RISE team on strategy, people, and business growth.',
    filterLabel: 'Filter by insight category',
    filterSemua: 'All',
    labelPilihan: 'Featured article',
    bacaArtikel: 'Read article',
    artikelTerbaru: 'Latest articles',
    kosongFilter: 'There are no insights in this category yet. Try another category.',
    kosong: {
      judul: 'No insights have been published yet.',
      isi: 'Please check back soon. The RISE team is preparing articles on strategy, people, and business growth.',
      tombolLayanan: 'Explore our services',
      tombolBeranda: 'Back to home',
      topik: 'Topics we will cover',
    },
    penulis: 'RISE Team',
    waktuBaca: (menit: number) => `${menit} min read`,
    sebelumnya: 'Previous page',
    berikutnya: 'Next page',
    navigasiHalaman: 'Insight list pages',
    halamanKe: (n: number) => `Page ${n}`,
    ajakan: {
      judul: 'Facing a similar challenge in your organization?',
      isi: 'Tell us about it. A free initial discussion to understand your needs.',
      tombol: 'Tell us about it',
    },
    ajakanArtikel: {
      judul: 'Want to explore this topic for your organization?',
      isi: 'Discuss your organization’s needs with the RISE team.',
      tombol: 'Free initial discussion',
    },
    bagikan: {
      label: 'Share',
      linkedin: 'Share on LinkedIn',
      whatsapp: 'Share on WhatsApp',
      email: 'Share by email',
      salin: 'Copy link',
      tersalin: 'Link copied',
    },
    referensi: 'References',
    terkait: 'Related articles',
    pratinjau: 'You are previewing a draft. This page is not yet visible to the public.',
    keluarPratinjau: 'Exit preview',
    rutePratinjau: {
      perluMasuk: 'Sign in to the CMS to see the preview.',
      slugTidakValid: 'Invalid slug.',
    },
  },
  halaman404: {
    meta: {
      title: 'Page not found | RISE',
      description:
        'The page you are looking for could not be found. Return to the home page or contact the RISE team.',
    },
    judul: 'We could not find this page.',
    isi: 'The link you followed may have changed or contain a typo. Let us get you back on track.',
    beranda: 'Back to home',
    layanan: 'See our services',
    kontak: 'Contact us',
  },
  lead: {
    meta: {
      title: 'Contact RISE | Discuss Our Services',
      description:
        'Tell us about your organization’s or business’s needs and challenges through the form or WhatsApp. The RISE team is ready to talk and help you define the first step.',
    },
    deskripsiTanpaWhatsapp:
      'Tell us about your organization’s or business’s needs and challenges through the form. The RISE team is ready to talk and help you define the first step.',
    judul: 'Contact us to discuss our services',
    subjudul:
      'Tell us about your organization’s or business’s needs and challenges. The RISE team is ready to talk and help identify the most suitable first step.',
    pengantar:
      'Please fill in the form below with some basic information. You don’t need to prepare a long explanation; further needs can be discussed in the initial conversation. All fields are required unless marked optional.',
    label: {
      nama: 'Full name',
      perusahaan: 'Company / organization',
      jabatan: 'Job title',
      email: 'Email',
      telepon: 'Phone / WhatsApp number',
      layanan: 'Service of interest',
      pesan: 'Tell us what you need',
      opsional: '(optional)',
      pilihLayanan: 'Choose a service',
    },
    placeholder: {
      nama: 'Your name',
      perusahaan: 'Company name',
      jabatan: 'E.g. HR Manager',
      email: 'name@company.com',
      telepon: '08xx xxxx xxxx',
      pesan: 'Briefly describe the situation or challenge you are facing…',
    },
    layanan: {
      'konsultasi-manajemen': 'Management Consulting',
      'konsultasi-bisnis': 'Business Consulting',
      'psikologi-industri-organisasi': 'Industrial & Organizational Psychology',
      'pelatihan-pengembangan': 'Training & Development',
      'belum-yakin': 'Not sure yet / need to discuss',
    },
    judulForm: 'Consultation form',
    persetujuan: {
      awal: 'I agree that RISE may use this data to follow up on my consultation request, in accordance with the ',
      tautan: 'Privacy Policy',
      akhir: '.',
    },
    error: {
      namaKosong: 'Please enter your name.',
      namaPanjang: 'Your name is too long. Please keep it under 100 characters.',
      perusahaanKosong: 'Please enter your company or organization name.',
      jabatanKosong: 'Please enter your job title.',
      emailKosong: 'Please enter your email address.',
      emailFormat: 'This email address does not look right. Example: name@company.com.',
      teleponFormat:
        'This phone number does not look right. Use digits only, e.g. 081234567890 or +6281234567890.',
      layananKosong:
        'Please choose a service. If you are not sure, choose "Not sure yet / need to discuss".',
      pesanKosong: 'Please briefly tell us what you need.',
      pesanPendek:
        'Your message is too short. Add a few more words so we can understand your needs.',
      pesanPanjang: 'Your message is too long. Please keep it under 2,000 characters.',
      persetujuan: 'To continue, please tick the data processing consent.',
      terlaluSering:
        'You have submitted several times in a short period. Please wait a few minutes and try again.',
      server:
        'Sorry, your message could not be sent. Please try again shortly, or contact us on WhatsApp.',
      serverTanpaWhatsapp:
        'Sorry, your message could not be sent. Please try again shortly, or contact us by email or phone.',
      offline: 'You appear to be offline. Check your connection and try again.',
      ringkasan: (n: number) =>
        `${n} ${n === 1 ? 'field needs' : 'fields need'} attention. Please check the highlighted fields.`,
    },
    tombol: { kirim: 'Send consultation request', mengirim: 'Sending...' },
    labelHoneypot: 'Website',
    sukses: {
      judul: 'Thank you, we have received your request.',
      isi: 'We will contact you by email.',
      penutup: 'Need a faster response? Connect with RISE on WhatsApp.',
      tombolWhatsapp: 'Chat on WhatsApp',
      kembali: 'Back to home',
    },
    kartuWhatsapp: {
      judul: 'Need a faster response?',
      isi: 'Connect with RISE on WhatsApp.',
      tombol: 'Chat on WhatsApp',
    },
    kontakLangsung: {
      judul: 'Or contact us directly',
      email: 'Email',
      telepon: 'Office phone',
      jam: 'Office hours',
      alamat: 'Office address',
    },
    peta: 'Open in Google Maps',
  },
}
