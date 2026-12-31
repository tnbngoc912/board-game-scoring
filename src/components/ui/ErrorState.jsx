import React from 'react'
import { useTranslations } from 'next-intl'

export function ErrorState({ message, action }) {
  const t = useTranslations('common')
  return (
    <div className="paper-card empty-state">
      <p>{message ?? t('states.errorTitle')}</p>
      {action || null}
    </div>
  )
}
