import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  RadioTower,
  ShieldCheck,
  ShoppingBag,
  TrainFront,
  Zap,
  type LucideIcon,
} from 'lucide-react'

/** Ikon pilihan Admin untuk sektor Klien di Beranda (global Bagian Opsional). */
export const IKON_SEKTOR = {
  'landmark': { label: 'Bank / keuangan', ikon: Landmark },
  'shield-check': { label: 'Asuransi / penjaminan', ikon: ShieldCheck },
  'building-2': { label: 'Pemerintahan / gedung', ikon: Building2 },
  'train-front': { label: 'Transportasi', ikon: TrainFront },
  'factory': { label: 'Tambang / manufaktur', ikon: Factory },
  'zap': { label: 'Energi', ikon: Zap },
  'radio-tower': { label: 'Telekomunikasi', ikon: RadioTower },
  'heart-pulse': { label: 'Kesehatan', ikon: HeartPulse },
  'graduation-cap': { label: 'Pendidikan', ikon: GraduationCap },
  'shopping-bag': { label: 'Ritel / konsumen', ikon: ShoppingBag },
  'briefcase': { label: 'Lainnya', ikon: Briefcase },
} satisfies Record<string, { label: string; ikon: LucideIcon }>

export type KodeIkonSektor = keyof typeof IKON_SEKTOR
