import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { rute } from '@/situs/rute'

export async function GET() {
  ;(await draftMode()).disable()
  redirect(rute('id').insight)
}
