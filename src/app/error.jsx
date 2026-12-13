'use client'

import { useEffect } from 'react'
import { reportClientError } from '../lib/errorReporter'

export default function ErrorPage({ error, reset }) {
  useEffect(() => {
    reportClientError({
      type: 'REACT_ERROR_BOUNDARY',
      message: error?.message || 'Lỗi hiển thị trang',
      stack: error?.stack,
      extra: error?.digest ? { digest: error.digest } : undefined,
    })
  }, [error])

  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
      <h2>Đã có lỗi xảy ra</h2>
      <p style={{ opacity: 0.75, maxWidth: 420 }}>
        Hệ thống đã ghi nhận sự cố. Vui lòng thử tải lại trang.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer' }}
      >
        Thử lại
      </button>
    </div>
  )
}
