import type { GlobalConfig } from 'payload'

import { minimal, punyaPeran } from '@/access/peran'
import { IKON_SEKTOR } from '@/components/ikonSektor'
import { revalidasiSitus } from '@/situs/revalidasi'

/**
 * Tampil atau sembunyikan bagian yang datanya belum tentu ada. Semua mati secara bawaan;
 * Admin menyalakannya setelah profil Konsultan, logo Klien, atau testimoni siap dipublikasikan.
 * Global ini juga menyimpan angka dan sektor pengalaman Klien (selalu tampil bila terisi).
 */
export const BagianOpsional: GlobalConfig = {
  slug: 'bagian-opsional',
  label: 'Bagian Opsional',
  access: { read: () => true, update: minimal('admin') },
  admin: { hidden: ({ user }) => !punyaPeran(user, 'admin'), group: 'Profil RISE' },
  hooks: { afterChange: [() => revalidasiSitus()] },
  fields: [
    {
      name: 'tampilKonsultan',
      label: 'Tampilkan profil Konsultan di Tentang Kami',
      type: 'checkbox',
      defaultValue: false,
    },
    { name: 'tampilKlien', label: 'Tampilkan Klien di Beranda', type: 'checkbox', defaultValue: false },
    { name: 'tampilTestimoni', label: 'Tampilkan testimoni di Beranda', type: 'checkbox', defaultValue: false },
    {
      type: 'collapsible',
      label: 'Pengalaman Klien',
      admin: {
        description:
          'Angka dan sektor di Beranda (hero, Mengapa RISE, bagian Klien) dan Tentang Kami. Diisi manual, tidak dihitung dari logo Klien.',
      },
      fields: [
        {
          name: 'jumlahKlien',
          label: 'Jumlah organisasi',
          type: 'text',
          required: true,
          defaultValue: '35+',
          maxLength: 8,
          admin: { description: 'Ditulis apa adanya, misalnya 35+.' },
        },
        {
          name: 'sektor',
          label: 'Sektor',
          labels: { singular: 'Sektor', plural: 'Sektor' },
          type: 'array',
          maxRows: 8,
          fields: [
            { name: 'nama', type: 'text', required: true, localized: true },
            { name: 'jumlah', label: 'Jumlah organisasi', type: 'number', required: true, min: 1 },
            {
              name: 'ikon',
              type: 'select',
              required: true,
              defaultValue: 'briefcase',
              options: Object.entries(IKON_SEKTOR).map(([value, { label }]) => ({ value, label })),
            },
          ],
        },
      ],
    },
  ],
}
