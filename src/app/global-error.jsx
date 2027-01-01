'use client'

import { useEffect } from 'react'
import { reportClientError } from '../lib/errorReporter'
import {
  browserNavigation,
  buildErrorBoundaryExtra,
  isChunkLoadError,
  recoverFromChunkLoadError,
} from '../lib/chunkLoadRecovery'

function detectGlobalLocale() {
  if (typeof window !== 'undefined') {
    if (window.location?.pathname?.startsWith('/en')) return 'en'
    if (document.documentElement?.lang?.toLowerCase().startsWith('en')) return 'en'
  }
  return 'vi'
}

export default function GlobalError({ error, reset }) {
  const chunkError = isChunkLoadError(error)
  const isEn = detectGlobalLocale() === 'en'

  useEffect(() => {
    if (chunkError) {
      const recoveryStatus = recoverFromChunkLoadError()
      if (recoveryStatus !== 'exhausted') {
        return
      }

      reportClientError({
        type: 'REACT_GLOBAL_ERROR',
        message: error?.message || 'Lỗi tải tài nguyên toàn ứng dụng',
        stack: error?.stack,
        extra: buildErrorBoundaryExtra(error, { chunkReloadAttempted: true }),
      })
      return
    }

    reportClientError({
      type: 'REACT_GLOBAL_ERROR',
      message: error?.message || 'Lỗi nghiêm trọng toàn ứng dụng',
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
    <html lang={isEn ? 'en' : 'vi'}>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
        <h2>
          {chunkError
            ? isEn
              ? 'Unable to load app resources'
              : 'Không thể tải tài nguyên ứng dụng'
            : isEn
              ? 'Application error'
              : 'Ứng dụng gặp sự cố'}
        </h2>
        <p style={{ opacity: 0.75, maxWidth: 420 }}>
          {chunkError
            ? isEn
              ? 'Your network connection is unstable or the app was just updated. Please reload the page.'
              : 'Kết nối mạng không ổn định hoặc ứng dụng vừa được cập nhật. Vui lòng tải lại trang.'
            : isEn
              ? 'An automatic error report has been sent. Please try again.'
              : 'Hệ thống đã tự động gửi báo cáo lỗi. Vui lòng thử lại.'}
        </p>
        <button
          type="button"
          onClick={handleRetry}
          style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
        >
          {chunkError
            ? isEn
              ? 'Reload page'
              : 'Tải lại trang'
            : isEn
              ? 'Reload'
              : 'Tải lại'}
        </button>
      </body>
    </html>
  )
}
