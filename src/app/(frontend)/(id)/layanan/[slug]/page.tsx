import { HalamanLayanan, metadataLayanan, paramsLayanan, type PropsLayanan } from '@/halaman/Layanan'

export const generateStaticParams = () => paramsLayanan('id')
export const generateMetadata = (props: PropsLayanan) => metadataLayanan('id', props)

export default function Page(props: PropsLayanan) {
  return <HalamanLayanan locale="id" {...props} />
}
