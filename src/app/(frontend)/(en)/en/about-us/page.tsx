import { metadataTentangKami, TentangKami } from '@/halaman/TentangKami'

export const metadata = metadataTentangKami('en')

export default function Page() {
  return <TentangKami locale="en" />
}
