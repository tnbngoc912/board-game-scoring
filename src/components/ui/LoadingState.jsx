import React from 'react'
import { useTranslations } from 'next-intl'
import { LoadingOverlay } from '../LoadingOverlay'

export function LoadingState({ label }) {
  const t = useTranslations('common')
  return (
    <div className="screen loading-shell" aria-busy="true">
      <LoadingOverlay label={label ?? t('actions.loading')} />
    </div>
  )
}
