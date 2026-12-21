'use client'
import Script from 'next/script'
import { GHL_FORMS, GHL_HOST } from '../config.js'

// Embeds the GoHighLevel form for the current language.
export default function GhlForm({ lang, fallback }) {
  const f = GHL_FORMS[lang]
  if (!f?.id) return fallback
  const src = `${GHL_HOST}/widget/form/${f.id}`
  return (
    <>
      <iframe
        src={src}
        id={`inline-${f.id}`}
        title={f.name}
        style={{ width: '100%', height: f.height, border: 'none', borderRadius: 12, display: 'block', background: 'transparent' }}
        allowtransparency="true"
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
      />
      <p className="ghl-fallback">
        <a href={src} target="_blank" rel="noopener">{lang === 'fr' ? 'Le formulaire ne s’affiche pas? Ouvre-le ici' : 'Form not showing? Open it here'} ↗</a>
      </p>
      <Script src={`${GHL_HOST}/js/form_embed.js`} strategy="afterInteractive" />
    </>
  )
}
