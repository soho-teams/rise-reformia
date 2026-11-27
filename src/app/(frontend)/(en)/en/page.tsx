import { Beranda, metadataBeranda } from '@/halaman/Beranda'

export const metadata = metadataBeranda('en')

export default function Page() {
  return <Beranda locale="en" />
}
