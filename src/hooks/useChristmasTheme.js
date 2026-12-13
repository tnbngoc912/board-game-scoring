'use client'

import { useCallback, useEffect, useState } from 'react'

export const SEASONAL_EFFECTS_STORAGE_KEY = 'bg_seasonal_effects_enabled'
const LEGACY_CHRISTMAS_KEY = 'bg_christmas_enabled'
const SYNC_EVENT = 'bg-seasonal-effects-change'

/**
 * Bảng ngày Mùng 1 Tết Nguyên Đán (Dương lịch) từ 2026 đến 2035: [year, month(1-12), day].
 */
const LUNAR_NEW_YEAR_DATES = [
  [2026, 2, 17],
  [2027, 2, 6],
  [2028, 1, 26],
  [2029, 2, 13],
  [2030, 2, 3],
  [2031, 1, 23],
  [2032, 2, 11],
  [2033, 1, 31],
  [2034, 2, 19],
  [2035, 2, 8],
]

const MS_PER_DAY = 24 * 60 * 60 * 1000

/**
 * Tự động bật trong mùa Giáng Sinh: từ 1/12 đến hết 5/1.
 * Có thể override bằng NEXT_PUBLIC_CHRISTMAS_THEME ('true' | 'false').
 */
export function isChristmasSeason(date = new Date()) {
  const override = process.env.NEXT_PUBLIC_CHRISTMAS_THEME
  if (override === 'false') return false
  if (override === 'true') return true

  const month = date.getMonth() // 0-indexed: 0 = Jan, 11 = Dec
  const day = date.getDate()
  return month === 11 || (month === 0 && day <= 5)
}

/**
 * Tự động bật trong mùa Tết Nguyên Đán: từ 23 tháng Chạp (Mùng 1 - 7 ngày)
 * đến hết Mùng 10 Tết (Mùng 1 + 9 ngày), dựa trên lịch Âm 2026–2035.
 */
export function isTetSeason(date = new Date()) {
  const override = process.env.NEXT_PUBLIC_TET_THEME
  if (override === 'false') return false
  if (override === 'true') return true

  const currentUtcDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())

  for (const [year, month, day] of LUNAR_NEW_YEAR_DATES) {
    const tetDay = Date.UTC(year, month - 1, day)
    const startDay = tetDay - 7 * MS_PER_DAY // ~23 tháng Chạp (Ông Công Ông Táo)
    const endDay = tetDay + 9 * MS_PER_DAY // Hết Mùng 10 Tết
    if (currentUtcDay >= startDay && currentUtcDay <= endDay) {
      return true
    }
  }

  return false
}

/**
 * Xác định mùa lễ hội đang active: 'christmas' | 'tet' | null.
 * Hỗ trợ ép chế độ test qua NEXT_PUBLIC_SEASONAL_THEME ('tet' | 'christmas' | 'none').
 */
export function getActiveSeason(date = new Date()) {
  const seasonalOverride = process.env.NEXT_PUBLIC_SEASONAL_THEME
  if (seasonalOverride === 'none' || seasonalOverride === 'false') return null
  if (seasonalOverride === 'tet') return 'tet'
  if (seasonalOverride === 'christmas') return 'christmas'

  if (isChristmasSeason(date)) return 'christmas'
  if (isTetSeason(date)) return 'tet'
  return null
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

export function useActiveSeason() {
  const { mounted, enabled: seasonalEnabled, toggle } = useSeasonalEffects()
  const [season, setSeason] = useState(null)

  useEffect(() => {
    setSeason(getActiveSeason())
  }, [])

  const activeSeason = mounted && seasonalEnabled ? season : null

  return {
    mounted,
    season: activeSeason,
    isSeason: mounted && Boolean(season),
    enabled: Boolean(activeSeason),
    toggle,
  }
}

export function useChristmasTheme() {
  const { mounted, season, toggle } = useActiveSeason()

  return {
    mounted,
    isSeason: mounted && isChristmasSeason(),
    enabled: season === 'christmas',
    toggle,
  }
}
