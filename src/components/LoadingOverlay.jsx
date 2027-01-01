import React from 'react'
import { useTranslations } from 'next-intl'

export function LoadingOverlay({ label, inline = false }) {
  const t = useTranslations('common')
  const resolvedLabel = label ?? t('actions.loading')
  return (
    <div
      className={`loading-overlay${inline ? ' inline' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={resolvedLabel}
    >
      <div className="loading-overlay-spinner" aria-hidden="true" />
      <div className="loading-overlay-text">{resolvedLabel}</div>
    </div>
  )
}
