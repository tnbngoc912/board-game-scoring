'use client'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'bg_christmas_enabled'
const SYNC_EVENT = 'bg-christmas-theme-change'

/**
 * Tự động bật trong mùa Giáng Sinh: từ 1/12 đến hết 5/1.
 * Có thể override bằng biến môi trường NEXT_PUBLIC_CHRISTMAS_THEME ('true' | 'false').
 */
export function isChristmasSeason(date = new Date()) {
  const override = process.env.NEXT_PUBLIC_CHRISTMAS_THEME
  if (override === 'false') return false
  if (override === 'true') return true

  const month = date.getMonth() // 0-indexed: 0 = Jan, 11 = Dec
  const day = date.getDate()
  return month === 11 || (month === 0 && day <= 5)
}

function readStoredPreference() {
  if (typeof window === 'undefined') return true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === 'false') return false
    return true
  } catch {
    return true
  }
}

export function useChristmasTheme() {
  const [mounted, setMounted] = useState(false)
  const [isSeason, setIsSeason] = useState(false)
  const [userEnabled, setUserEnabled] = useState(true)

  useEffect(() => {
    setMounted(true)
    setIsSeason(isChristmasSeason())
    setUserEnabled(readStoredPreference())

    const handleSync = () => {
      setUserEnabled(readStoredPreference())
    }

    window.addEventListener(SYNC_EVENT, handleSync)
    window.addEventListener('storage', handleSync)

    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync)
      window.removeEventListener('storage', handleSync)
    }
  }, [])

  const toggle = useCallback(() => {
    setUserEnabled((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next))
        window.dispatchEvent(new Event(SYNC_EVENT))
      } catch {
        // Bỏ qua nếu localStorage bị chặn
      }
      return next
    })
  }, [])

  return {
    mounted,
    isSeason: mounted && isSeason,
    enabled: mounted && isSeason && userEnabled,
    toggle,
  }
}
