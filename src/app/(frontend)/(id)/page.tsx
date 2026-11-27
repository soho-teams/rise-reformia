import { Beranda, metadataBeranda } from '@/halaman/Beranda'

export const metadata = metadataBeranda('id')

export default function Page() {
  return <Beranda locale="id" />
}
