'use client'

import { useCallback, useEffect, useState } from 'react'

export const SEASONAL_EFFECTS_STORAGE_KEY = 'bg_seasonal_effects_enabled'
const LEGACY_CHRISTMAS_KEY = 'bg_christmas_enabled'
const SYNC_EVENT = 'bg-seasonal-effects-change'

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
    const raw = window.localStorage.getItem(SEASONAL_EFFECTS_STORAGE_KEY)
    if (raw !== null) return raw !== 'false'

    const legacy = window.localStorage.getItem(LEGACY_CHRISTMAS_KEY)
    if (legacy === 'false') return false
    return true
  } catch {
    return true
  }
}

/**
 * Công tắc dùng chung cho toàn bộ hiệu ứng theo mùa (Giáng Sinh, Tết, lễ hội...).
 */
export function useSeasonalEffects() {
  const [mounted, setMounted] = useState(false)
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    setMounted(true)
    setEnabled(readStoredPreference())

    const handleSync = () => {
      setEnabled(readStoredPreference())
    }

    window.addEventListener(SYNC_EVENT, handleSync)
    window.addEventListener('storage', handleSync)

    return () => {
      window.removeEventListener(SYNC_EVENT, handleSync)
      window.removeEventListener('storage', handleSync)
    }
  }, [])

  const toggle = useCallback(() => {
    let nextValue = true
    setEnabled((prev) => {
      nextValue = !prev
      try {
        window.localStorage.setItem(SEASONAL_EFFECTS_STORAGE_KEY, String(nextValue))
        window.dispatchEvent(new Event(SYNC_EVENT))
      } catch {
        // Bỏ qua nếu localStorage bị chặn
      }
      return nextValue
    })
    return nextValue
  }, [])

  return {
    mounted,
    enabled: mounted ? enabled : true,
    toggle,
  }
}

export function useChristmasTheme() {
  const { mounted, enabled: seasonalEnabled, toggle } = useSeasonalEffects()
  const [isSeason, setIsSeason] = useState(false)

  useEffect(() => {
    setIsSeason(isChristmasSeason())
  }, [])

  return {
    mounted,
    isSeason: mounted && isSeason,
    enabled: mounted && isSeason && seasonalEnabled,
    toggle,
  }
}
