'use client'

import { useEffect } from 'react'
import { reportClientError } from '../lib/errorReporter'

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    reportClientError({
      type: 'REACT_GLOBAL_ERROR',
      message: error?.message || 'Lỗi nghiêm trọng toàn ứng dụng',
      stack: error?.stack,
      extra: error?.digest ? { digest: error.digest } : undefined,
    })
  }, [error])

  return (
    <html lang="vi">
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
        <h2>Ứng dụng gặp sự cố</h2>
        <p style={{ opacity: 0.75 }}>Hệ thống đã tự động gửi báo cáo lỗi. Vui lòng thử lại.</p>
        <button
          type="button"
          onClick={() => reset()}
          style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
        >
          Tải lại
        </button>
      </body>
    </html>
  )
}
