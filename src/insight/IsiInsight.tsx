import type { SerializedUploadNode } from '@payloadcms/richtext-lexical'
import { RichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'

import type { Insight, Media } from '@/payload-types'

/** Layar sampai lebar ini memakai Versi ponsel gambar, bila ada. */
const LEBAR_PONSEL = 640

const media = (nilai: unknown) => (nilai && typeof nilai === 'object' && 'url' in nilai ? (nilai as Media) : undefined)

/**
 * Gambar di isi Insight. Sama seperti bawaan Payload (ukuran kartu dan sampul sebagai `<source>`),
 * ditambah Versi ponsel untuk layar sempit. Ukuran og dilewati karena dipotong ke 1200x630.
 */
function Gambar({ node }: { node: SerializedUploadNode }) {
  const doc = media(node.value)
  if (!doc?.url || !doc.mimeType?.startsWith('image')) return null
  const ponsel = media(doc.versiPonsel)
  const ukuran = [doc.sizes?.kartu, doc.sizes?.sampul].filter((u) => u?.url && u.width)
  return (
    <picture>
      {ponsel?.url && <source media={`(max-width: ${LEBAR_PONSEL}px)`} srcSet={ponsel.url} width={ponsel.width ?? undefined} height={ponsel.height ?? undefined} />}
      {ukuran.map((u) => (
        <source key={u!.url} media={`(max-width: ${u!.width}px)`} srcSet={u!.url!} type={u!.mimeType ?? undefined} />
      ))}
      <img src={doc.url} alt={doc.alt} width={doc.width ?? undefined} height={doc.height ?? undefined} />
    </picture>
  )
}

const konverter: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => <Gambar node={node as SerializedUploadNode} />,
})

/** Isi artikel Insight. Butuh Insight yang dibaca dengan depth 2 agar Versi ponsel ikut terbaca. */
export function IsiInsight({ isi }: { isi: Insight['isi'] }) {
  return <RichText data={isi} converters={konverter} disableContainer />
}
