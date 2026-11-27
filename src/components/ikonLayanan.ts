import { Brain, Compass, GraduationCap, TrendingUp, type LucideIcon } from 'lucide-react'

import type { SlugLayanan } from '@/layanan'

/** Ikon tiap Layanan, sama di dropdown header, Beranda, dan halaman Layanan (docs/rise-reformia.pen). */
export const IKON_LAYANAN: Record<SlugLayanan, LucideIcon> = {
  'konsultasi-manajemen': Compass,
  'konsultasi-bisnis': TrendingUp,
  'psikologi-industri-organisasi': Brain,
  'pelatihan-pengembangan': GraduationCap,
}
