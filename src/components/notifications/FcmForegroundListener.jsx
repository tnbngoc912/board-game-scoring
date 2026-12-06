'use client'

import { useEffect, useState } from 'react'

const FCM_ENABLED_KEY = 'scorekeeper_fcm_enabled'

function isFcmEnabledLocally() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(FCM_ENABLED_KEY) === 'true'
  } catch {
    return false
  }
}

export function FcmForegroundListener() {
  const [isEnabled, setIsEnabled] = useState(false)

  useEffect(() => {
    setIsEnabled(isFcmEnabledLocally())

    function handleEnabled() {
      setIsEnabled(true)
    }

    function handleDisabled() {
      setIsEnabled(false)
    }

    window.addEventListener('scorekeeper:fcm-enabled', handleEnabled)
    window.addEventListener('scorekeeper:fcm-disabled', handleDisabled)
    return () => {
      window.removeEventListener('scorekeeper:fcm-enabled', handleEnabled)
      window.removeEventListener('scorekeeper:fcm-disabled', handleDisabled)
    }
  }, [])

  useEffect(() => {
    if (!isEnabled) return undefined

    let unsubscribe = null
    let isMounted = true

    import('../../api/firebaseNotifications')
      .then(({ listenForegroundNotifications, showFcmNotification }) =>
        listenForegroundNotifications(showFcmNotification)
      )
      .then((nextUnsubscribe) => {
        if (!isMounted) {
          nextUnsubscribe?.()
          return
        }
        unsubscribe = nextUnsubscribe
      })
      .catch(() => {})

    return () => {
      isMounted = false
      unsubscribe?.()
    }
  }, [isEnabled])

  return null
}
