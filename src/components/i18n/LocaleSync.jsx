'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '../../i18n/navigation'
import { isSupportedLocale, isViOnlyPath, LOCALE_COOKIE_NAME } from '../../i18n/detection'
import { setCurrentLocale } from '../../api/backendService'
import { useAppDataStore } from '../../store/appDataStore'
import { useAuthStore } from '../../store/authStore'

function readLocaleCookie() {
  if (typeof document === 'undefined') return ''
  const match = document.cookie
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${LOCALE_COOKIE_NAME}=`))
  if (!match) return ''
  return decodeURIComponent(match.slice(LOCALE_COOKIE_NAME.length + 1)).trim().toLowerCase()
}

export function LocaleSync() {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const prevLocaleRef = useRef(locale)
  const syncedUserKeyRef = useRef('')
  const invalidateBoardGames = useAppDataStore((state) => state.invalidateBoardGames)
  const invalidateHistory = useAppDataStore((state) => state.invalidateHistory)
  const user = useAuthStore((state) => state.user)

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

  // Đồng bộ preferred_locale của tài khoản khi user đăng nhập trên thiết bị chưa chọn cookie thủ công
  useEffect(() => {
    const userId = user?.id || user?._id || ''
    const preferredLocale = user?.preferred_locale
    if (!userId || !isSupportedLocale(preferredLocale)) {
      if (!userId) syncedUserKeyRef.current = ''
      return
    }
    if (syncedUserKeyRef.current === userId) return
    syncedUserKeyRef.current = userId

    const existingCookie = readLocaleCookie()
    if (isSupportedLocale(existingCookie)) return

    try {
      document.cookie = `${LOCALE_COOKIE_NAME}=${preferredLocale}; path=/; max-age=31536000; SameSite=Lax`
    } catch {
      // ignore
    }

    if (preferredLocale !== locale && !isViOnlyPath(pathname)) {
      router.replace(pathname, { locale: preferredLocale })
    }
  }, [user, locale, pathname, router])

  return null
}
