'use client'

import { useEffect } from 'react'
import { reportClientError } from '../../lib/errorReporter'

export function GlobalErrorMonitor() {
  useEffect(() => {
    const handleWindowError = (event) => {
      reportClientError({
        type: 'WINDOW_ERROR',
        message: event.message || 'Unhandled window error',
        stack: event.error instanceof Error ? event.error.stack : undefined,
        extra: {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
        },
      })
    }

    const handleUnhandledRejection = (event) => {
      const reason = event.reason
      const message =
        reason instanceof Error
          ? reason.message
          : typeof reason === 'string'
            ? reason
            : 'Unhandled Promise Rejection'
      const stack = reason instanceof Error ? reason.stack : undefined

      reportClientError({
        type: 'UNHANDLED_REJECTION',
        message,
        stack,
      })
    }

    window.addEventListener('error', handleWindowError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    return () => {
      window.removeEventListener('error', handleWindowError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [])

  return null
}
