import { metadataTentangKami, TentangKami } from '@/halaman/TentangKami'

export const metadata = metadataTentangKami('id')

export default function Page() {
  return <TentangKami locale="id" />
}
