import { HalamanLayanan, metadataLayanan, paramsLayanan, type PropsLayanan } from '@/halaman/Layanan'

export const generateStaticParams = () => paramsLayanan('en')
export const generateMetadata = (props: PropsLayanan) => metadataLayanan('en', props)

export default function Page(props: PropsLayanan) {
  return <HalamanLayanan locale="en" {...props} />
}
