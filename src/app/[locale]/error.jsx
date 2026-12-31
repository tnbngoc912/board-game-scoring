'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { reportClientError } from '../../lib/errorReporter'
import {
  browserNavigation,
  buildErrorBoundaryExtra,
  isChunkLoadError,
  recoverFromChunkLoadError,
} from '../../lib/chunkLoadRecovery'

export default function ErrorPage({ error, reset }) {
  const t = useTranslations('common')
  const chunkError = isChunkLoadError(error)

  useEffect(() => {
    if (chunkError) {
      const recoveryStatus = recoverFromChunkLoadError()
      if (recoveryStatus !== 'exhausted') {
        return
      }

      reportClientError({
        type: 'REACT_ERROR_BOUNDARY',
        message: error?.message || 'Lỗi tải tài nguyên trang',
        stack: error?.stack,
        extra: buildErrorBoundaryExtra(error, { chunkReloadAttempted: true }),
      })
      return
    }

    reportClientError({
      type: 'REACT_ERROR_BOUNDARY',
      message: error?.message || 'Lỗi hiển thị trang',
      stack: error?.stack,
      extra: error?.digest ? { digest: error.digest } : undefined,
    })
  }, [chunkError, error])

  const handleRetry = () => {
    if (chunkError) {
      browserNavigation.reload()
      return
    }
    reset()
  }

  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
      <h2>{chunkError ? t('states.chunkLoadTitle') : t('states.genericErrorTitle')}</h2>
      <p style={{ opacity: 0.75, maxWidth: 420 }}>
        {chunkError ? t('states.chunkLoadMessage') : t('states.genericErrorMessage')}
      </p>
      <button
        type="button"
        onClick={handleRetry}
        style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
      >
        {chunkError ? t('actions.reloadPage') : t('actions.retry')}
      </button>
    </div>
  )
}
