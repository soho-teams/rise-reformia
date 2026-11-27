import type { KebijakanPrivasi } from './kebijakanPrivasi'

// PERLU TINJAUAN RISE: draf terjemahan Soho dari Kebijakan Privasi (SOH-357), ikut ditinjau
// penasihat hukum bersama versi Indonesia. Penanda [PERLU DATA RISE] sengaja tetap berbahasa
// Indonesia karena ditujukan untuk tim RISE, bukan pengunjung.
export const kebijakanPrivasiEn: KebijakanPrivasi = {
  meta: {
    title: 'Privacy Policy | RISE',
    description:
      'How RISE (Reformia Inspirasi Semesta) collects, uses, and protects your personal data, with reference to Indonesian Law No. 27 of 2022 on Personal Data Protection.',
  },
  judul: 'Privacy Policy',
  draf: 'DRAFT, awaiting review by RISE and legal counsel. Sections marked [PERLU DATA RISE] are still to be completed.',
  catatanBahasa:
    'This English version is provided for convenience. If there is any difference between the English and Indonesian versions, the Indonesian version prevails.',
  info: [
    {
      label: 'Effective from',
      isi: '`[PERLU DATA RISE: tanggal berlaku]`',
    },
    {
      label: 'Last updated',
      isi: '`[PERLU DATA RISE: tanggal]`',
    },
  ],
  blok: [
    { jenis: 'h2', teks: 'Introduction' },
    {
      jenis: 'p',
      teks: 'We at RISE (Reformia Inspirasi Semesta) value your trust. This policy explains what personal data we collect through this website, how we use it, how long we keep it, and what rights you have. It has been prepared with reference to Indonesian Law No. 27 of 2022 on Personal Data Protection (the PDP Law).',
    },
    { jenis: 'h2', teks: '1. Personal data controller' },
    {
      jenis: 'p',
      teks: 'The personal data controller is: `[PERLU DATA RISE: nama badan hukum lengkap, misalnya PT ..., dan alamat terdaftar]`',
    },
    {
      jenis: 'p',
      teks: 'Contact for personal data matters: `[PERLU DATA RISE: email khusus privasi dan/atau nama pejabat/petugas pelindungan data pribadi]`',
    },
    { jenis: 'h2', teks: '2. Data we collect' },
    { jenis: 'p', teks: '**Data you provide through the consultation form:**' },
    {
      jenis: 'ul',
      butir: [
        'Full name',
        'Company or organization name',
        'Job title',
        'Email address',
        'Phone number (if you provide it)',
        'Service of interest',
        'The message you write',
      ],
    },
    {
      jenis: 'p',
      teks: '**Data you provide through WhatsApp or email:** Your phone number, profile name, and the content of the conversation when you contact us.',
    },
    {
      jenis: 'p',
      teks: '**Technical data collected automatically:** `[PERLU DATA RISE: konfirmasi data teknis yang dikumpulkan, misalnya alamat IP, jenis peramban, halaman yang dikunjungi, serta apakah memakai cookie atau layanan analitik (mis. Google Analytics). Sesuaikan bagian ini dengan konfigurasi situs yang sebenarnya.]`',
    },
    {
      jenis: 'p',
      teks: 'We do not ask for specific personal data, such as health or biometric data, through this form. Please do not include such data in the message field.',
    },
    { jenis: 'h2', teks: '3. How we use your data' },
    { jenis: 'p', teks: 'We use your data to:' },
    {
      jenis: 'ol',
      butir: [
        'Respond to your consultation request and contact you.',
        'Explore your needs and prepare a proposal for working together.',
        'Manage relationships with prospective clients and clients.',
        'Maintain the security and performance of the website.',
        'Comply with legal obligations, where applicable.',
      ],
    },
    {
      jenis: 'p',
      teks: '`[PERLU DATA RISE: konfirmasi bila data juga dipakai untuk mengirim newsletter atau Insight. Bila ya, perlu persetujuan terpisah dan tambahan opsi berhenti berlangganan.]`',
    },
    { jenis: 'p', teks: 'We do not sell your personal data.' },
    { jenis: 'h2', teks: '4. Legal basis for processing' },
    {
      jenis: 'p',
      teks: 'We process your data based on the **valid consent** you give by ticking the consent box on the form. For follow-up communication in exploring or carrying out a working relationship, the basis for processing may also be **performance of a contract** or **legitimate interest**, as permitted by the PDP Law.',
    },
    {
      jenis: 'p',
      teks: '`[PERLU DATA RISE: penasihat hukum perlu mengonfirmasi dasar pemrosesan yang paling tepat untuk setiap tujuan]`',
    },
    { jenis: 'h2', teks: '5. Who may receive your data' },
    { jenis: 'p', teks: 'Your data may be accessed by:' },
    {
      jenis: 'ul',
      butir: [
        'Authorized RISE staff who handle consultation requests (Admins);',
        'Technology service providers that help us operate the website, such as hosting, email, and analytics `[PERLU DATA RISE: nama penyedia layanan]`;',
        'Public authorities, where required by law.',
      ],
    },
    { jenis: 'p', teks: 'Service providers may only use the data for the purposes we specify.' },
    {
      jenis: 'p',
      teks: '`[PERLU DATA RISE: apakah data disimpan atau diproses di luar wilayah Indonesia? Bila ya, jelaskan.]`',
    },
    { jenis: 'h2', teks: '6. Retention period' },
    {
      jenis: 'p',
      teks: 'Lead data is kept for `[PERLU DATA RISE: masa simpan, misalnya 24 bulan sejak kontak terakhir]` or for as long as needed for the purposes above. After that, we delete or anonymize the data, unless regulations require us to keep it longer.',
    },
    { jenis: 'h2', teks: '7. Data security' },
    {
      jenis: 'p',
      teks: 'We apply reasonable technical and organizational measures to protect your data from unauthorized access, alteration, or disclosure. Access to Lead data is limited to authorized Admins.',
    },
    {
      jenis: 'p',
      teks: 'In the event of a personal data protection failure, we will notify you and the relevant authority in accordance with the PDP Law.',
    },
    {
      jenis: 'p',
      teks: '`[PERLU DATA RISE: penasihat hukum perlu memastikan rincian prosedur dan tenggat pemberitahuan sesuai ketentuan yang berlaku]`',
    },
    { jenis: 'h2', teks: '8. Your rights as a data subject' },
    { jenis: 'p', teks: 'Under the PDP Law, you have the right to:' },
    {
      jenis: 'ul',
      butir: [
        'Obtain information about the identity, legal basis, purpose, and accountability of the party requesting your data;',
        'Complete and update your personal data;',
        'Access and obtain a copy of your personal data;',
        'End the processing of, delete, and/or destroy your personal data;',
        'Withdraw the consent you have given;',
        'Object to certain processing, and suspend or restrict processing;',
        'Sue and receive compensation for violations in the processing of your data, in accordance with the regulations.',
      ],
    },
    {
      jenis: 'p',
      teks: '**How to exercise your rights:** send a request to `[PERLU DATA RISE: email privasi]` stating the name and email address you used on the form. We will respond within `[PERLU DATA RISE: jangka waktu, usulan: 3 x 24 jam untuk konfirmasi dan paling lambat 14 hari kerja untuk pelaksanaan]`.',
    },
    { jenis: 'p', teks: 'Withdrawing consent does not affect processing that took place before the withdrawal.' },
    { jenis: 'h2', teks: '9. Cookies' },
    {
      jenis: 'p',
      teks: '`[PERLU DATA RISE: jelaskan jenis cookie yang dipakai situs dan cara mengaturnya. Bila memakai cookie non-esensial, perlu banner persetujuan. Isi setelah developer mengonfirmasi cookie dan alat analitik yang dipakai.]`',
    },
    { jenis: 'h2', teks: '10. Links to other websites' },
    {
      jenis: 'p',
      teks: 'This website may contain links to third-party websites, including WhatsApp. Their privacy policies apply and are outside our control.',
    },
    { jenis: 'h2', teks: '11. Changes to this policy' },
    {
      jenis: 'p',
      teks: 'We may update this policy. Significant changes will be marked on this page with the latest update date.',
    },
    { jenis: 'h2', teks: '12. Contact us' },
    { jenis: 'p', teks: 'Questions or requests about personal data can be sent to:' },
    {
      jenis: 'ul',
      butir: ['Email: `[PERLU DATA RISE: email privasi]`', 'Address: `[PERLU DATA RISE: alamat]`'],
    },
  ],
}
