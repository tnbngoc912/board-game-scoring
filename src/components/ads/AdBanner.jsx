'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'

export function AdBanner({
  slot,
  format = 'auto',
  responsive = true,
  className = '',
  style,
}) {
  const locale = useLocale()
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
  const pushedRef = useRef(false)

  useEffect(() => {
    if (!clientId || pushedRef.current) return
    pushedRef.current = true
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // Ignore AdSense push errors when ad blockers or script delays occur
    }
  }, [clientId])

  if (!clientId) {
    return null
  }

  return (
    <div
      className={className ? `ad-banner-wrapper ${className}` : 'ad-banner-wrapper'}
      style={{
        minHeight: 100,
        width: '100%',
        overflow: 'hidden',
        ...style,
      }}
      aria-label={locale === 'en' ? 'Advertisement' : 'Quảng cáo'}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: 100 }}
        data-ad-client={clientId}
        {...(slot ? { 'data-ad-slot': slot } : {})}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  )
}
