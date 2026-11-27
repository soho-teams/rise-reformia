import type { SlugLayanan } from '@/layanan'
import type { HalamanLayanan, layananBersama } from './layanan'

// PERLU TINJAUAN RISE: draf terjemahan Soho dari copy Layanan (SOH-354).
export const layananBersamaEn: typeof layananBersama = {
  ctaUtama: 'Free initial discussion',
  ctaPenutup: 'Schedule an initial discussion',
  labelLingkupSingkat: 'Scope of service',
  tanda: { label: 'When you need it', ctaJudul: 'Does any of this sound familiar?', ctaTautan: 'Discuss it with RISE' },
  hasil: { label: 'Expected outcomes' },
  pendekatan: {
    label: 'Our approach',
    judul: 'How does RISE work?',
    pengantar:
      'RISE believes every organization has its own characteristics and needs. We work alongside you, from understanding the challenge to designing and implementing solutions that make a real difference.',
    langkah: [
      {
        nama: 'Understand',
        padanan: '',
        ikon: 'search',
        isi: 'Understanding the organization’s situation, challenges, needs, and goals through discussion, information gathering, and an initial diagnosis.',
      },
      {
        nama: 'Analyze',
        padanan: '',
        ikon: 'scan-search',
        isi: 'Identifying root causes and mapping the gap between the current situation and the desired one.',
      },
      {
        nama: 'Design',
        padanan: '',
        ikon: 'pencil-ruler',
        isi: 'Developing strategies and solutions that are relevant, realistic, and in line with the organization’s capacity and priorities.',
      },
      {
        nama: 'Implement',
        padanan: '',
        ikon: 'rocket',
        isi: 'Supporting implementation through facilitation, capability building, and knowledge transfer.',
      },
      {
        nama: 'Refine',
        padanan: '',
        ikon: 'refresh-ccw',
        isi: 'Evaluating results, measuring progress, and identifying further improvements for lasting impact.',
      },
    ],
  },
  faq: { label: 'FAQ', judul: 'Frequently asked questions', tautan: 'Have another question? Contact us' },
}

export const halamanLayananEn: Record<SlugLayanan, HalamanLayanan> = {
  'konsultasi-manajemen': {
    meta: {
      title: 'Management Consulting: Strategy & Organization Structure | RISE',
      description:
        'Support for executives and HR in shaping strategy, building an effective organization structure, and optimizing business processes. Free initial discussion with RISE.',
    },
    judul: 'Aligning direction, moving the organization forward.',
    pengantar:
      'RISE Management Consulting helps executives and HR practitioners shape strategy, build an effective organization structure, and optimize business processes to improve performance and organizational effectiveness.',
    foto: { src: '/foto/layanan-konsultasi-manajemen.jpg', alt: '' },
    lingkupSingkat: [
      'Strategy & Work Plans',
      'Structure & Organization Design',
      'Business Processes',
      'Procedures & Performance Indicators',
      'Change Management',
    ],
    tanda: {
      judul: 'Signs your organization needs restructuring.',
      pengantar: 'If some of the situations below sound familiar, it may be time to reorganize.',
      butir: [
        {
          ikon: 'split',
          judul: 'Strategy is not aligned',
          isi: 'The company strategy has been defined, but it is not yet understood and translated consistently by every part of the organization.',
        },
        {
          ikon: 'users',
          judul: 'Unclear roles and responsibilities',
          isi: 'Roles and responsibilities between units still overlap or have not been clearly defined.',
        },
        {
          ikon: 'git-pull-request-arrow',
          judul: 'Inefficient decision-making',
          isi: 'Simple operational decisions have to go through too many layers of approval.',
        },
        {
          ikon: 'network',
          judul: 'The structure no longer fits',
          isi: 'Company growth means the existing organization structure no longer matches the needs and complexity of the business.',
        },
        {
          ikon: 'user-round',
          judul: 'Dependence on individuals',
          isi: 'Work still depends on certain individuals, while systems and procedures are not yet working optimally.',
        },
      ],
    },
    lingkup: {
      label: 'Scope of services',
      judul: 'RISE scope of services',
      pengantar: 'Every engagement is tailored to your needs. Each area can be chosen on its own or combined into one program.',
      butir: [
        {
          ikon: 'target',
          judul: 'Organizational Strategy and Work Plans',
          isi: 'Developing and refining the organization’s strategy and work plans to ensure alignment with business goals.',
        },
        {
          ikon: 'network',
          judul: 'Structure and Organization Design',
          isi: 'Designing and organizing the structure, including clear roles, responsibilities, and authority.',
        },
        {
          ikon: 'workflow',
          judul: 'Business Processes',
          isi: 'Mapping, analyzing, and improving business processes to raise operational effectiveness and efficiency.',
        },
        {
          ikon: 'clipboard-check',
          judul: 'Work Procedures and Performance Indicators',
          isi: 'Developing work procedures and performance indicators as guidelines for execution and for measuring the organization’s achievements.',
        },
        {
          ikon: 'refresh-cw',
          judul: 'Organizational Change Management',
          isi: 'Supporting organizational change so that the transition runs effectively and sustainably.',
        },
      ],
    },
    hasil: {
      judul: 'After the engagement, your organization can expect:',
      butir: [
        {
          judul: 'Aligned Direction and Priorities',
          isi: 'Strategic direction and priorities that are understood and carried out consistently at every level of the organization.',
        },
        { judul: 'Clear Structure and Roles', isi: 'A clear organization structure, with well-defined roles and responsibilities.' },
        { judul: 'Effective Work Processes', isi: 'Work processes that are simpler, more efficient, and well documented.' },
        {
          judul: 'Performance Indicators',
          isi: 'Clear indicators and benchmarks to monitor and evaluate the organization’s progress.',
        },
      ],
      catatan:
        'Results depend on the organization’s situation, needs, and commitment to implementing the recommendations. RISE does not promise specific results before understanding your organization’s situation and challenges.',
    },
    faq: [
      {
        tanya: 'Is this service only for large companies?',
        jawab:
          'No. This service is open to organizations of all types and sizes that need support. Through an initial discussion, RISE will help understand your needs and determine the most suitable form of service.',
      },
      {
        tanya: 'How long does an engagement take?',
        jawab: 'It depends on the scope and complexity of the issue. We will share an estimate after the initial discussion.',
      },
      {
        tanya: 'Can this service be combined with other RISE services?',
        jawab:
          'Yes. For example, restructuring can be followed by people assessment or a Training & Development program.',
      },
    ],
    penutup: {
      judul: 'It starts with a conversation.',
      isi: 'Tell us about your organization’s situation and challenges. RISE is ready to help identify your needs and define the right first step.',
    },
    pesanWhatsapp: 'Hello RISE, I am interested in your Management Consulting service and would like to discuss it further.',
  },
  'konsultasi-bisnis': {
    meta: {
      title: 'Business Consulting for Business Owners and SMEs | RISE',
      description:
        'Support for business owners and managers to strengthen how the business is run, build effective systems, and define realistic growth steps. Free initial discussion.',
    },
    judul: 'Your business has grown. Now it is time to organize it for the next stage.',
    pengantar:
      'RISE Business Consulting supports business owners and managers in strengthening how the business is run, building more effective systems, and defining growth steps that are realistic and sustainable.',
    foto: { src: '/foto/layanan-konsultasi-bisnis.jpg', alt: '' },
    lingkupSingkat: [
      'Business Model & Market',
      'Business Growth Plan',
      'Team & Organization Management',
      'Business Performance Indicators',
      'Growth Readiness',
    ],
    tanda: {
      judul: 'Challenges business owners often face.',
      pengantar: 'If some of the situations below sound familiar, it may be time to organize your business for its next stage of growth.',
      butir: [
        {
          ikon: 'user-check',
          judul: 'Decisions depend on the owner',
          isi: 'Decision-making is still centered on the owner, so operations and business development struggle to run independently.',
        },
        {
          ikon: 'chart-pie',
          judul: 'Unclear sources of profit',
          isi: 'Sales keep coming in, but it is not yet clear which products, services, or customer segments are the most profitable.',
        },
        {
          ikon: 'users',
          judul: 'The team grew, the system did not',
          isi: 'The team has grown, but tasks, responsibilities, and ways of working have not been organized well.',
        },
        {
          ikon: 'list-ordered',
          judul: 'Unclear growth priorities',
          isi: 'There are more and more growth opportunities, but the priorities and strategic steps to take are not yet clear.',
        },
        {
          ikon: 'wallet',
          judul: 'Business and personal finances are mixed',
          isi: 'Business and personal finances are still mixed, making the business’s financial condition and profitability hard to track accurately.',
        },
      ],
    },
    lingkup: {
      label: 'How we can help',
      judul: 'How can we help?',
      pengantar:
        'Our support covers marketing, finance, and financing assistance, tailored to your business’s situation and priorities.',
      butir: [
        {
          ikon: 'store',
          judul: 'Business Model and Market',
          isi: 'Sharpening the business model, identifying target markets, and defining the business’s value proposition.',
        },
        {
          ikon: 'map',
          judul: 'Business Growth Plan',
          isi: 'Developing a growth plan that is realistic and in line with the business’s potential and priorities.',
        },
        {
          ikon: 'users',
          judul: 'Team and Organization Management',
          isi: 'Organizing the structure, roles and responsibilities, and working rules to support team effectiveness.',
        },
        {
          ikon: 'gauge',
          judul: 'Business Performance Indicators',
          isi: 'Developing simple performance indicators to track the business’s achievements and progress.',
        },
        {
          ikon: 'trending-up',
          judul: 'Growth Readiness',
          isi: 'Preparing the business to grow by strengthening work systems, delegation, and operational independence.',
        },
      ],
    },
    hasil: {
      judul: 'After the engagement, business owners can expect:',
      butir: [
        {
          judul: 'Clarity on the Business and Its Direction',
          isi: 'A clearer understanding of the business’s current situation, growth potential, and future direction.',
        },
        {
          judul: 'Growth Priorities',
          isi: 'Growth priorities that are identified and agreed based on the business’s needs and potential.',
        },
        {
          judul: 'Operational Independence',
          isi: 'A team and work systems that are more independent, so day-to-day operations no longer rely entirely on the owner.',
        },
        {
          judul: 'Follow-Up Plan',
          isi: 'A follow-up plan that is clear, realistic, and achievable within the business’s capacity.',
        },
      ],
      catatan:
        'RISE prioritizes growth steps that are realistic, gradual, and consistent, so they can be applied in line with the business’s situation and capabilities.',
    },
    format: {
      label: 'Engagement formats:',
      butir: [
        { label: 'In person', ikon: 'users-round' },
        { label: 'Online', ikon: 'monitor' },
        { label: 'Periodic', ikon: 'calendar-sync' },
      ],
    },
    faq: [
      {
        tanya: 'Is this service suitable for small businesses?',
        jawab:
          'Yes. This service is designed to help business owners of all sizes, including SMEs, grow and organize their businesses. Size is not a barrier to getting support; the scope will be adjusted to your business’s needs and situation.',
      },
      {
        tanya: 'What is the difference between Business Consulting and Management Consulting?',
        jawab:
          'Management Consulting focuses on organizing strategy, structure, and processes within an organization. Business Consulting focuses on supporting business owners in growing their business. If you are not sure, choose "Not sure yet / need to discuss" on the form and we will help you decide.',
      },
      {
        tanya: 'Can RISE guarantee higher revenue?',
        jawab:
          'No consultant can honestly guarantee that. What we offer is careful analysis and clear growth steps.',
      },
    ],
    penutup: {
      judul: 'Tell us about your business journey.',
      isi: 'Tell us what you have built, the challenges you are facing, and where you want to take your business. RISE is ready to help you define the right growth steps.',
    },
    pesanWhatsapp: 'Hello RISE, I am interested in your Business Consulting service and would like to discuss it further.',
  },
  'psikologi-industri-organisasi': {
    meta: {
      title: 'Industrial & Organizational Psychology: Assessment & People | RISE',
      description:
        'Psychology-based assessment, recruitment support, people development, and organizational diagnosis for more objective people decisions. RISE services for HR and management.',
    },
    judul: 'People decisions that are more objective and data-driven.',
    pengantar:
      'RISE Industrial and Organizational Psychology services help HR practitioners and management make people decisions through a scientific, data-driven psychological approach, covering assessment, recruitment, and people development.',
    foto: { src: '/foto/layanan-psikologi-industri-organisasi.jpg', alt: '' },
    lingkupSingkat: [
      'Candidate Assessment',
      'Employee Assessment',
      'Recruitment Support',
      'Assessment-Based People Development',
      'Organizational Diagnosis',
    ],
    tanda: {
      judul: 'Signs your organization needs a psychological approach.',
      pengantar:
        'If some of the situations below sound familiar, a psychological approach can help you make better people decisions.',
      butir: [
        {
          ikon: 'user-search',
          judul: 'Hiring Accuracy',
          isi: 'Candidates perform convincingly in interviews, but their performance after joining falls short of expectations.',
        },
        {
          ikon: 'arrow-up-down',
          judul: 'Objective Career Decisions',
          isi: 'Promotion and transfer decisions are not yet supported by an objective mapping of competencies and potential.',
        },
        {
          ikon: 'log-out',
          judul: 'High Employee Turnover',
          isi: 'Employee turnover is high, but its causes have not been clearly identified.',
        },
        {
          ikon: 'sparkles',
          judul: 'Talent Development',
          isi: 'High-potential employees are not yet identified systematically and are not getting the development they need.',
        },
        {
          ikon: 'users',
          judul: 'Team Dynamics and Working Relationships',
          isi: 'Team dynamics and interactions show signs of problems, but the root causes are not yet clearly understood.',
        },
      ],
    },
    lingkup: {
      label: 'How can RISE help you',
      judul: 'How can RISE help you?',
      pengantar: 'Our focus is assessment and people development. RISE does not provide candidate sourcing (headhunting).',
      butir: [
        {
          ikon: 'clipboard-list',
          judul: 'Candidate Assessment',
          isi: 'Psychological assessment of candidates to support recruitment and selection.',
        },
        {
          ikon: 'id-card',
          judul: 'Employee Assessment',
          isi: 'Employee assessment to support promotion, transfer, and potential-mapping decisions.',
        },
        {
          ikon: 'file-search',
          judul: 'Recruitment Support',
          isi: 'Developing job profiles and selection criteria, and designing and conducting structured interviews.',
        },
        {
          ikon: 'sprout',
          judul: 'Assessment-Based People Development',
          isi: 'Designing people development programs based on assessment results and competency development needs.',
        },
        {
          ikon: 'activity',
          judul: 'Organizational Diagnosis',
          isi: 'Conducting surveys and reviews of organizational conditions, including employee engagement and work climate.',
        },
      ],
    },
    hasil: {
      judul: 'A more objective basis for every people decision.',
      butir: [
        {
          judul: 'Insight into Competencies and Potential',
          isi: 'A more objective picture of individual competencies and potential as a basis for people decisions.',
        },
        {
          judul: 'A Structured Selection Process',
          isi: 'A selection process that is more systematic, structured, and aligned with job requirements.',
        },
        { judul: 'Team Potential Mapping', isi: 'A map of the strengths, potential, and development areas of individuals and teams.' },
        {
          judul: 'Data-Driven Development Plans',
          isi: 'People development plans built on assessment results and development needs.',
        },
      ],
      catatan: 'Assessment is a decision-support tool, not a substitute for management’s judgment and evaluation.',
    },
    jaminan: [
      {
        ikon: 'badge-check',
        judul: 'Licensed professional psychologists',
        isi: 'RISE consultants are professional psychologists with academic qualifications from leading universities and relevant professional certifications and licenses. Every assessment tool and method is chosen to fit the organization’s characteristics, context, and needs.',
      },
      {
        ikon: 'shield-check',
        judul: 'Confidentiality protected',
        isi: 'We keep all assessment results confidential and ensure they are managed and communicated ethically, professionally, and in line with applicable regulations.',
      },
    ],
    faq: [
      {
        tanya: 'Is an assessment the same as a psychological test?',
        jawab:
          'No. A psychological test is one of the methods that may be used in an assessment. RISE services cover much more, from defining the assessment’s purpose and choosing suitable methods to interpreting results and preparing follow-up recommendations.',
      },
      {
        tanya: 'How is the confidentiality of assessment results protected?',
        jawab: 'Assessment results are kept confidential and shared only with authorized parties as agreed.',
      },
      {
        tanya: 'Is assessment available for a small number of participants?',
        penanda: 'PERLU DATA RISE: ketentuan minimum peserta, jika ada',
      },
    ],
    penutup: {
      judul: 'Let’s talk about your people needs.',
      isi: 'Tell us about the people management needs and challenges you are facing. RISE is ready to help identify your needs and choose the most suitable assessment or development approach.',
    },
    pesanWhatsapp:
      'Hello RISE, I am interested in your Industrial & Organizational Psychology service and would like to discuss it further.',
  },
  'pelatihan-pengembangan': {
    meta: {
      title: 'Employee Training & Competency Development | RISE',
      description:
        'Training and competency development programs designed around your organization’s needs: needs analysis, leadership, teamwork, and talent. Free initial discussion.',
    },
    judul: 'From learning to real change in the workplace.',
    pengantar:
      'RISE designs and develops training and competency development programs tailored to your organization’s needs, to strengthen individual capability and team effectiveness.',
    foto: { src: '/foto/layanan-pelatihan-pengembangan.jpg', alt: '' },
    lingkupSingkat: [
      'Training Needs Analysis',
      'Leadership & Management',
      'Interpersonal Skills & Teamwork',
      'Talent & Future Leaders',
      'Competency Mapping',
    ],
    tanda: {
      judul: 'When training does not lead to change.',
      pengantar: 'If some of the situations below sound familiar, it may be time to redesign your training program.',
      butir: [
        {
          ikon: 'repeat',
          judul: 'Learning is not applied',
          isi: 'Training is delivered regularly, but what people learn is not yet applied effectively on the job.',
        },
        {
          ikon: 'file-text',
          judul: 'Content lacks relevance',
          isi: 'Training content is not relevant enough to the needs and challenges of everyday work.',
        },
        {
          ikon: 'list-checks',
          judul: 'Needs have not been analyzed',
          isi: 'Training needs are set mostly by request, not by a systematic analysis of competency gaps.',
        },
        {
          ikon: 'user-round-plus',
          judul: 'New leaders are not ready',
          isi: 'New managers or team leaders are not yet well prepared to take on leadership roles.',
        },
        {
          ikon: 'circle-dollar-sign',
          judul: 'Impact is not measured',
          isi: 'A training budget has been allocated, but its effectiveness and impact on performance have not been clearly measured.',
        },
      ],
    },
    lingkup: {
      label: 'How we can help',
      judul: 'How can we help?',
      pengantar: 'Programs are designed around your needs, from a single team to the whole organization.',
      butir: [
        {
          ikon: 'search-check',
          judul: 'Training Needs Analysis',
          isi: 'Analyzing training needs to identify competency gaps and development priorities.',
        },
        {
          ikon: 'crown',
          judul: 'Leadership and Management Development',
          isi: 'Training programs to strengthen leadership and management capabilities.',
        },
        {
          ikon: 'handshake',
          judul: 'Interpersonal Skills and Teamwork',
          isi: 'Training to improve interpersonal, communication, and team collaboration skills.',
        },
        {
          ikon: 'star',
          judul: 'Talent and Future Leader Development',
          isi: 'Development programs for high-potential employees and future leaders.',
        },
        {
          ikon: 'map',
          judul: 'Competency Mapping and Development',
          isi: 'Building a competency map and development direction to strengthen people capability.',
        },
      ],
      tema: {
        judul: 'Other training topics',
        butir: [
          'Total Rewards',
          'Performance Management System',
          'HR Business Partner',
          'Career Management, Talent & Succession Planning',
        ],
      },
    },
    hasil: {
      judul: 'After the program, your organization can expect:',
      butir: [
        {
          judul: 'Stronger Competencies',
          isi: 'Participants have the knowledge and skills their roles and responsibilities require.',
        },
        {
          judul: 'Learning Applied at Work',
          isi: 'Observable changes in behavior and work habits on the job.',
        },
        {
          judul: 'Follow-Up Plan',
          isi: 'A clear follow-up plan to make sure the training is applied and sustained.',
        },
        {
          judul: 'A Basis for Further Development',
          isi: 'A more focused basis for identifying needs and designing the next training program.',
        },
      ],
      catatan: 'Training can be delivered in person, online, or a combination of both, as needed and agreed together.',
    },
    faq: [
      {
        tanya: 'Can the training content be tailored to our industry?',
        jawab:
          'Yes. Training content and methods are designed around your industry’s characteristics, business context, and your organization’s needs and challenges.',
      },
      {
        tanya: 'Can training be delivered for a single department?',
        jawab: 'Yes. The scope can be adjusted, from a single team to the whole organization.',
      },
      {
        tanya: 'Is training available online?',
        jawab: 'Yes. Training can be delivered in person, online, or a combination of both, as needed and agreed together.',
      },
    ],
    penutup: {
      judul: 'Design training that hits the mark.',
      isi: 'Share your team’s competency needs and challenges. RISE is ready to help design a training program that is relevant and fits your organization’s needs.',
    },
    pesanWhatsapp: 'Hello RISE, I am interested in your Training & Development service and would like to discuss it further.',
  },
}
