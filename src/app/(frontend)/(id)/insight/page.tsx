import { DaftarInsight, metadataDaftarInsight, type PropsDaftarInsight } from '@/halaman/DaftarInsight'

export const generateMetadata = (props: PropsDaftarInsight) => metadataDaftarInsight('id', props)

export default function Page(props: PropsDaftarInsight) {
  return <DaftarInsight locale="id" {...props} />
}
