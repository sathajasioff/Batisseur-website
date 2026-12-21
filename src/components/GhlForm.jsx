'use client'
import Script from 'next/script'
import { GHL_FORMS } from '../config.js'

// Embeds the GoHighLevel form for the current language.
export default function GhlForm({ lang, fallback }) {
  const f = GHL_FORMS[lang]
  if (!f?.id) return fallback
  const src = `https://api.leadconnectorhq.com/widget/form/${f.id}`
  return (
    <>
      <iframe
        src={src}
        id={`inline-${f.id}`}
        title={f.name}
        style={{ width: '100%', height: f.height, border: 'none', borderRadius: 18 }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={f.name}
        data-height={f.height}
        data-layout-iframe-id={`inline-${f.id}`}
        data-form-id={f.id}
        loading="lazy"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </>
  )
}
