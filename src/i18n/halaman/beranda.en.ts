import type { beranda } from './beranda'

// PERLU TINJAUAN RISE: draf terjemahan Soho dari copy Beranda (SOH-353).
export const berandaEn: typeof beranda = {
  meta: {
    title: 'RISE | Management, Business, and People Consulting',
    description:
      'RISE is a strategic partner for HR leaders, executives, and business owners: management consulting, business consulting, industrial and organizational psychology, and training and development.',
  },
  hero: {
    label: 'Human Insight. Business Impact.',
    judul: 'Sustainable business growth starts with an organization that is well structured,',
    judulLanjutan: 'effectively managed, and supported by capable people.',
    pengantar:
      'RISE is a strategic partner for HR leaders, executives, and business owners in building effective organizations and sustainable businesses, through integrated solutions in strategy, organization, people management and development, and business and team capability development.',
    ctaUtama: 'Free initial discussion',
    ctaKedua: 'Explore our services',
    foto: {
      src: '/foto/beranda-hero.jpg',
      alt: 'A consultant presents a plan on a whiteboard to a team seated around a table',
    },
  },
  keteranganJumlahKlien: 'private companies, state-owned enterprises, and government institutions have worked with RISE consultants.',
  sorotan: [
    { judul: 'Four services, one partner', isi: 'Management, I/O psychology, business, and people development.' },
    { judul: 'We start by understanding you', isi: 'Recommendations are built from your organization’s context.' },
    { judul: 'An initial discussion to understand your needs', isi: 'No cost, no commitment.' },
  ],
  layanan: {
    label: 'Our services',
    judul: 'Four services, one partner for every organizational challenge.',
    pengantar:
      'Every organization has its own needs and challenges. Find the right service for your organization, or discuss the challenges you are facing with RISE. We are ready to help map your needs and shape relevant solutions.',
    labelTab: 'Choose a service',
    ragu: { tanya: 'Not sure which service fits?', tautan: 'Tell us your situation and we will help map it' },
    lihatDetail: 'View service details',
    labelLingkup: 'Scope of service',
    panel: {
      'konsultasi-manajemen': {
        tagline: 'Aligning direction, moving the organization forward.',
        deskripsi:
          'We help organizations shape strategy, build effective structures, and simplify business processes so that every part of the organization moves in step toward its business goals.',
        lingkup: [
          'Strategy & Work Plans',
          'Structure & Organization Design',
          'Business Processes',
          'Procedures & Performance Indicators',
          'Change Management',
        ],
      },
      'konsultasi-bisnis': {
        tagline: 'Your business has grown. Now it is time to organize it for the next stage.',
        deskripsi:
          'RISE Business Consulting supports business owners and managers in strengthening how the business is run, building more effective systems, and defining growth steps that are realistic and sustainable.',
        lingkup: [
          'Business Model & Market',
          'Business Growth Plan',
          'Team & Organization Management',
          'Business Performance Indicators',
          'Growth Readiness',
        ],
      },
      'psikologi-industri-organisasi': {
        tagline: 'People decisions that are more objective and data-driven.',
        deskripsi:
          'We help HR practitioners and management make people decisions through a scientific, data-driven psychological approach, covering assessment, recruitment, and people development.',
        lingkup: [
          'Candidate Assessment',
          'Employee Assessment',
          'Recruitment Support',
          'Assessment-Based People Development',
          'Organizational Diagnosis',
        ],
      },
      'pelatihan-pengembangan': {
        tagline: 'From learning to real change in the workplace.',
        deskripsi:
          'RISE designs and develops training and competency development programs tailored to your organization’s needs, to strengthen individual capability and team effectiveness.',
        lingkup: [
          'Training Needs Analysis',
          'Leadership & Management',
          'Interpersonal Skills & Teamwork',
          'Talent & Future Leaders',
          'Competency Mapping',
        ],
      },
    },
    altFoto: {
      'konsultasi-manajemen': 'Colorful sticky notes with ideas from a team',
      'konsultasi-bisnis': 'A clothing store owner smiling in her shop',
      'psikologi-industri-organisasi': 'Employees working at desks in a spacious office',
      'pelatihan-pengembangan': 'Participants attending a training session in a classroom',
    },
  },
  persoalan: {
    label: 'Does this sound familiar?',
    judul: 'Challenges we often see in the field.',
    penutup: 'One conversation can be the start of the right solution.',
    cta: 'Tell us your situation',
    butir: [
      {
        label: 'Team',
        isi: 'The team has grown, but workflows, roles, and responsibilities have not yet been organized to match.',
      },
      {
        label: 'Recruitment',
        isi: 'Recruitment is running, but it is still hard to be sure that candidates truly fit the job requirements and the organization’s needs.',
      },
      {
        label: 'Leadership',
        isi: 'The business keeps growing, while decision-making and day-to-day operations still depend on the owner.',
      },
      {
        label: 'Training',
        isi: 'Training has been delivered, but new knowledge and skills are not yet fully applied on the job.',
      },
    ],
  },
  alasan: {
    label: 'Why partner with RISE',
    judul: 'Consulting is more than a report. We work alongside you until the solution is real.',
    bukti:
      'RISE consultants have handled management and business projects for national and multinational private companies, state-owned enterprises, and government institutions.',
    pilar: [
      {
        judul: 'Multidisciplinary Expertise',
        isi: 'A cross-disciplinary approach that brings together management, psychology, and business to understand organizational issues as a whole.',
      },
      {
        judul: 'Evidence-Based Solutions',
        isi: 'Recommendations grounded in analysis, data, and scientific methods for more objective, well-targeted decisions.',
      },
      {
        judul: 'Tailored to Your Needs',
        isi: 'Solutions designed around each organization’s characteristics, challenges, and specific needs, not a one-size-fits-all approach.',
      },
      {
        judul: 'Practical & Sustainable Impact',
        isi: 'Realistic solutions that can be implemented and make a real difference to organizational effectiveness and business growth.',
      },
    ],
  },
  klien: {
    label: 'RISE consultants’ experience',
    judul: 'Trusted by organizations across sectors.',
    pengantar:
      'RISE consultants have delivered projects for national and multinational private companies, state-owned enterprises, and government institutions.',
    labelSektor: 'Number of organizations by sector',
    labelLogo: 'Some of the organizations we have supported',
    keteranganLogo: (jumlah: string) =>
      `Some of the ${jumlah} organizations RISE consultants have worked with. Logos belong to their respective organizations.`,
  },
  alur: {
    label: 'How we work together',
    judul: 'Make change happen with RISE',
    langkah: [
      {
        judul: 'Share your needs',
        isi: 'Fill in the form or contact RISE on WhatsApp.',
        isiTanpaWhatsapp: 'Fill in the form or contact RISE by email or phone.',
      },
      { judul: 'Initial discussion', isi: 'We listen to your situation and identify the areas that need support.' },
      { judul: 'Engagement proposal', isi: 'RISE presents the scope, approach, and stages of work.' },
      { judul: 'Agreement', isi: 'We agree on the scope of work, schedule, and how it will be delivered.' },
      { judul: 'Project delivery', isi: 'RISE begins the engagement as agreed.' },
    ],
  },
  testimoni: { judul: 'What our clients say' },
  penutup: {
    judul: 'Take your first step with RISE',
    isi: 'Tell us about your organization’s challenges and needs. The RISE team is ready to listen, understand your situation, and help identify the first step and the most suitable direction for a solution.',
    ctaUtama: 'Schedule an initial discussion',
  },
}
