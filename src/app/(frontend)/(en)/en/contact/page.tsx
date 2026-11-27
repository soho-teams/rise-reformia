import { Kontak, metadataKontak, type PropsKontak } from '@/halaman/Kontak'

export const metadata = metadataKontak('en')

export default function Page(props: PropsKontak) {
  return <Kontak locale="en" {...props} />
}
