'use client'

import { useEffect } from 'react'
import { reportClientError } from '../../lib/errorReporter'

const TRANSIENT_NETWORK_MESSAGE_PATTERN =
  /^(a network error occurred\.?|failed to fetch|load failed|networkerror when attempting to fetch resource\.?)$/i

const ABORT_MESSAGE_PATTERN =
  /^(the user aborted a request|signal is aborted|aborterror)/i

function isTransientNetworkRejection({ message, reasonName, stack, isOnline }) {
  if (reasonName === 'AbortError' || ABORT_MESSAGE_PATTERN.test(message)) {
    return true
  }

  const isBrowserNetworkError =
    reasonName === 'NetworkError' || TRANSIENT_NETWORK_MESSAGE_PATTERN.test(message)

  if (!isBrowserNetworkError) return false

  return !stack || isOnline === false
}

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
      const reasonName =
        reason && typeof reason === 'object' && typeof reason.name === 'string' && reason.name
          ? reason.name
          : undefined
      const message =
        reason && typeof reason === 'object' && typeof reason.message === 'string' && reason.message.trim()
          ? reason.message.trim()
          : typeof reason === 'string' && reason.trim()
            ? reason.trim()
            : 'Unhandled Promise Rejection'
      const stack =
        reason && typeof reason === 'object' && typeof reason.stack === 'string' && reason.stack.trim()
          ? reason.stack
          : undefined
      const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : undefined

      if (isTransientNetworkRejection({ message, reasonName, stack, isOnline })) {
        return
      }

      const extra = {}
      if (reasonName) extra.reasonName = reasonName
      if (typeof isOnline === 'boolean') extra.isOnline = isOnline
      if (typeof document !== 'undefined' && document.visibilityState) {
        extra.visibilityState = document.visibilityState
      }

      reportClientError({
        type: 'UNHANDLED_REJECTION',
        message,
        stack,
        extra: Object.keys(extra).length > 0 ? extra : undefined,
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
