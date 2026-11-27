import type { tentangKami } from './tentangKami'

// PERLU TINJAUAN RISE: draf terjemahan Soho dari copy Tentang Kami (SOH-356).
export const tentangKamiEn: typeof tentangKami = {
  meta: {
    title: 'About RISE | Reformia Inspirasi Semesta',
    description:
      'RISE (Reformia Inspirasi Semesta) partners with organizations and businesses to organize, develop, and drive growth. Learn about our name, vision, mission, and values.',
  },
  judul: ['Human Insight.', 'Business Impact.'],
  pengantar:
    'RISE stands for Reformia Inspirasi Semesta. We are a partner for organizations and businesses, helping them organize, develop, and grow with the right direction and the right steps.',
  foto: { src: '/foto/tentang-kami.jpg', alt: 'A RISE consultant presents data to participants seated in a meeting room' },
  maknaNama: {
    label: 'The meaning of our name',
    judul: 'Reformia Inspirasi Semesta',
    pengantar: 'Three words that shape how RISE works with every organization.',
    kata: [
      {
        awal: 'R',
        sisa: 'eformia',
        judul: 'Renewal and Transformation',
        isi: 'The courage to evaluate, renew, and reorganize the way we work to create better results.',
      },
      {
        awal: 'I',
        sisa: 'nspirasi',
        judul: 'The Drive to Grow',
        isi: 'The energy and ideas that move people and organizations to keep learning, developing, and reaching their full potential.',
      },
      {
        awal: 'S',
        sisa: 'emesta',
        judul: 'A Holistic Perspective',
        isi: 'A view that covers every aspect of the organization and every person in it, as one interconnected whole.',
      },
    ],
  },
  cerita: {
    label: 'The RISE story',
    kutipan:
      'Organizational progress cannot be built by fixing a single aspect, but through synergy between strategy, systems, processes, and people.',
    sinergi: ['Strategy', 'Systems', 'Processes', 'People'],
    babak: [
      {
        label: 'The challenge',
        ikon: 'search',
        judul: 'Knowing the goal is not always enough.',
        isi: 'Every organization has goals and aspirations. Yet knowing the goal is not always enough to decide on the right steps. A defined strategy is not always implemented consistently, people’s potential is not yet fully developed, and work processes do not always support business growth as well as they could.',
      },
      {
        label: 'Where RISE comes in',
        ikon: 'puzzle',
        judul: 'One partner, four integrated areas of expertise.',
        isi: 'This is where RISE comes in. By bringing together management consulting, industrial and organizational psychology, business consulting, and training and development, RISE helps organizations understand their challenges, design solutions, and deliver improvements that make a real difference.',
      },
      {
        label: 'Our foundation',
        ikon: 'graduation-cap',
        judul: 'Founded by practitioners and consultants.',
        isi: 'RISE was founded by professionals experienced as management and business practitioners and consultants across industries, including at global consulting firms and leading educational institutions. Our recommendations are conceptually sound, as well as practical and ready to implement.',
      },
    ],
  },
  visi: {
    label: 'Vision',
    isi: 'To be a trusted strategic partner for organizations and businesses in Indonesia in building organizations that are effective, productive, adaptive, and sustainable.',
    kataKunci: ['Effective', 'Productive', 'Adaptive', 'Sustainable'],
  },
  misi: {
    label: 'Mission',
    butir: [
      {
        judul: 'Tailored solutions',
        isi: 'Delivering solutions and support tailored to each organization’s characteristics, needs, and real challenges.',
      },
      {
        judul: 'Integrated expertise',
        isi: 'Combining expertise in management, business, psychology, and technology to create solutions that are comprehensive, innovative, and focused on creating business value.',
      },
      {
        judul: 'Lasting capability',
        isi: 'Strengthening organizational and people capabilities through knowledge transfer, competency development, and implementation support for lasting change and better performance.',
      },
    ],
  },
  nilai: {
    label: 'Our values',
    judul: 'The values we hold',
    ringkas: 'Relevance · Integrity · Synergy · Empathy · Sustainability',
    butir: [
      {
        huruf: 'R',
        nama: 'Relevance',
        padanan: '',
        isi: 'Delivering solutions that are relevant, contextual, and matched to each client’s real needs and challenges.',
      },
      {
        huruf: 'I',
        nama: 'Integrity',
        padanan: '',
        isi: 'Upholding honesty, objectivity, professionalism, and responsibility in every action and decision.',
      },
      {
        huruf: 'S',
        nama: 'Synergy',
        padanan: '',
        isi: 'Building complementary collaboration, within the team and with clients, to create greater solutions and value.',
      },
      {
        huruf: 'E',
        nama: 'Empathy',
        padanan: '',
        isi: 'Understanding clients’ perspectives, needs, and challenges, and respecting every individual to build working relationships based on trust.',
      },
      {
        huruf: 'S',
        nama: 'Sustainability',
        padanan: '',
        isi: 'Continuously learning, adapting, and building capabilities to create added value and lasting positive impact.',
      },
    ],
  },
  keunggulan: { label: 'Why RISE' },
  konsultan: {
    judul: 'The people behind RISE',
    pengantar: 'Behind every engagement are consultants who listen, analyze, and develop recommendations together with you.',
  },
}
