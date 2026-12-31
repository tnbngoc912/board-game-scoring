'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'
import { setCurrentLocale } from '../../api/backendService'
import { useAppDataStore } from '../../store/appDataStore'

export function LocaleSync() {
  const locale = useLocale()
  const prevLocaleRef = useRef(locale)
  const invalidateBoardGames = useAppDataStore((state) => state.invalidateBoardGames)
  const invalidateHistory = useAppDataStore((state) => state.invalidateHistory)

  useEffect(() => {
    setCurrentLocale(locale)
    try {
      document.documentElement.lang = locale
    } catch {
      // ignore
    }

    if (prevLocaleRef.current !== locale) {
      prevLocaleRef.current = locale
      invalidateBoardGames()
      invalidateHistory()
    }
  }, [locale, invalidateBoardGames, invalidateHistory])

  return null
}
