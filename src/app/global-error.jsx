'use client'

import { useEffect } from 'react'
import { reportClientError } from '../lib/errorReporter'
import {
  browserNavigation,
  buildErrorBoundaryExtra,
  isChunkLoadError,
  recoverFromChunkLoadError,
} from '../lib/chunkLoadRecovery'

export default function GlobalError({ error, reset }) {
  const chunkError = isChunkLoadError(error)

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
    <html lang="vi">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
        <h2>{chunkError ? 'Không thể tải tài nguyên ứng dụng' : 'Ứng dụng gặp sự cố'}</h2>
        <p style={{ opacity: 0.75, maxWidth: 420 }}>
          {chunkError
            ? 'Kết nối mạng không ổn định hoặc ứng dụng vừa được cập nhật. Vui lòng tải lại trang.'
            : 'Hệ thống đã tự động gửi báo cáo lỗi. Vui lòng thử lại.'}
        </p>
        <button
          type="button"
          onClick={handleRetry}
          style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
        >
          {chunkError ? 'Tải lại trang' : 'Tải lại'}
        </button>
      </body>
    </html>
  )
}
