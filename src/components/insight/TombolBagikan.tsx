'use client'

import { Check, Link as IkonTautan, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'

import { getMessagesUmum, type Locale } from '@/i18n/klien'

/** Logo LinkedIn (lucide tidak lagi menyediakan ikon merek). */
function IkonLinkedin() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

/** Tombol bagikan artikel: LinkedIn, WhatsApp, email, dan salin tautan. */
export function TombolBagikan({ url, judul, locale }: { url: string; judul: string; locale: Locale }) {
  const t = getMessagesUmum(locale).insight.bagikan
  const [tersalin, setTersalin] = useState(false)
  const u = encodeURIComponent(url)
  const tautan = [
    { label: t.linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, ikon: <IkonLinkedin /> },
    { label: t.whatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${judul} ${url}`)}`, ikon: <MessageCircle size={17} aria-hidden="true" /> },
    { label: t.email, href: `mailto:?subject=${encodeURIComponent(judul)}&body=${u}`, ikon: <Mail size={17} aria-hidden="true" /> },
  ]

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setTersalin(true)
      setTimeout(() => setTersalin(false), 2500)
    } catch {
      // Clipboard bisa ditolak browser (misalnya tanpa HTTPS); tautan tetap ada di bilah alamat.
    }
  }

  return (
    <div className="bagikan">
      <p className="bagikan__label">{t.label}</p>
      <ul>
        {tautan.map(({ label, href, ikon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener" aria-label={label} title={label} className="bagikan__tombol">
              {ikon}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={salin} aria-label={t.salin} title={t.salin} className="bagikan__tombol">
            {tersalin ? <Check size={17} aria-hidden="true" /> : <IkonTautan size={17} aria-hidden="true" />}
          </button>
        </li>
      </ul>
      <p role="status" className="bagikan__status">
        {tersalin ? t.tersalin : ''}
      </p>
    </div>
  )
}
