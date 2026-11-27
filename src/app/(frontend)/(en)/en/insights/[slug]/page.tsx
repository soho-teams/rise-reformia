import { DetailInsight, metadataDetailInsight, type PropsDetailInsight } from '@/halaman/DetailInsight'

// Detail dirender saat pertama diminta lalu di-cache sampai Insight berubah (revalidasiSitus).
export const generateStaticParams = async () => []
export const generateMetadata = (props: PropsDetailInsight) => metadataDetailInsight('en', props)

export default function Page(props: PropsDetailInsight) {
  return <DetailInsight locale="en" {...props} />
}
