import { Kontak, metadataKontak, type PropsKontak } from '@/halaman/Kontak'

export const metadata = metadataKontak('id')

export default function Page(props: PropsKontak) {
  return <Kontak locale="id" {...props} />
}
