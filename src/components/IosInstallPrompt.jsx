'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { useIosInstallPrompt } from '../hooks/useIosInstallPrompt'

export function IosInstallPrompt() {
  const { showPrompt, dismissPrompt } = useIosInstallPrompt()
  const t = useTranslations('common')

  if (!showPrompt) return null

  return (
    <div className="ios-install-prompt" role="dialog" aria-labelledby="ios-prompt-title">
      <div className="ios-install-prompt-content">
        <h3 id="ios-prompt-title" style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: 'var(--color-text)' }}>
          {t('pwa.iosInstallTitle')}
        </h3>
        <p className="ios-install-prompt-text">
          {t('pwa.iosInstallIntroPrefix')} <strong>BG Score</strong> {t('pwa.iosInstallIntroSuffix')}
        </p>
        <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '13.5px', color: 'var(--color-text)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <li>
            {t('pwa.iosInstallStep1Prefix')} <strong>{t('pwa.iosInstallStep1Strong')}</strong>
            <span className="ios-install-prompt-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>
              </svg>
            </span>
            {t('pwa.iosInstallStep1Suffix')}
          </li>
          <li>
            {t('pwa.iosInstallStep2Prefix')} <strong>{t('pwa.iosInstallStep2Strong')}</strong>.
          </li>
        </ol>
        <div className="ios-install-prompt-buttons">
          <button 
            type="button" 
            className="ios-install-prompt-btn-dismiss" 
            onClick={dismissPrompt}
          >
            {t('pwa.dismiss')}
          </button>
        </div>
      </div>
    </div>
  )
}
