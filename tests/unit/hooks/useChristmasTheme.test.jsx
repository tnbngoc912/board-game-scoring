import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import {
  getActiveSeason,
  isChristmasSeason,
  isTetSeason,
  SEASONAL_EFFECTS_STORAGE_KEY,
  useActiveSeason,
  useChristmasTheme,
  useSeasonalEffects,
} from '../../../src/hooks/useChristmasTheme'

describe('useChristmasTheme, isTetSeason & useSeasonalEffects', () => {
  const originalChristmas = process.env.NEXT_PUBLIC_CHRISTMAS_THEME
  const originalTet = process.env.NEXT_PUBLIC_TET_THEME
  const originalSeasonal = process.env.NEXT_PUBLIC_SEASONAL_THEME

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_CHRISTMAS_THEME
    delete process.env.NEXT_PUBLIC_TET_THEME
    delete process.env.NEXT_PUBLIC_SEASONAL_THEME
    window.localStorage.clear()
  })

  afterEach(() => {
    if (originalChristmas === undefined) delete process.env.NEXT_PUBLIC_CHRISTMAS_THEME
    else process.env.NEXT_PUBLIC_CHRISTMAS_THEME = originalChristmas

    if (originalTet === undefined) delete process.env.NEXT_PUBLIC_TET_THEME
    else process.env.NEXT_PUBLIC_TET_THEME = originalTet

    if (originalSeasonal === undefined) delete process.env.NEXT_PUBLIC_SEASONAL_THEME
    else process.env.NEXT_PUBLIC_SEASONAL_THEME = originalSeasonal
  })

  it('tự động nhận diện mùa Giáng Sinh từ 1/12 đến 5/1', () => {
    expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isChristmasSeason(new Date(2026, 11, 25))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 5))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 6))).toBe(false)
    expect(isChristmasSeason(new Date(2026, 6, 15))).toBe(false)
  })

  it('tự động nhận diện mùa Tết Nguyên Đán từ 23 tháng Chạp đến hết Mùng 10 (2026–2035)', () => {
    // Tết 2027: Mùng 1 là 06/02/2027 -> bật từ 30/01/2027 đến 15/02/2027
    expect(isTetSeason(new Date(2027, 0, 29))).toBe(false)
    expect(isTetSeason(new Date(2027, 0, 30))).toBe(true)
    expect(isTetSeason(new Date(2027, 1, 6))).toBe(true)
    expect(isTetSeason(new Date(2027, 1, 15))).toBe(true)
    expect(isTetSeason(new Date(2027, 1, 16))).toBe(false)

    // Tết 2028: Mùng 1 là 26/01/2028 -> bật từ 19/01/2028 đến 04/02/2028
    expect(isTetSeason(new Date(2028, 0, 19))).toBe(true)
    expect(isTetSeason(new Date(2028, 1, 4))).toBe(true)
    expect(isTetSeason(new Date(2028, 1, 5))).toBe(false)

    expect(getActiveSeason(new Date(2027, 1, 6))).toBe('tet')
    expect(getActiveSeason(new Date(2026, 11, 24))).toBe('christmas')
    expect(getActiveSeason(new Date(2026, 6, 15))).toBe(null)
  })

  it('hỗ trợ toggle bật/tắt chung hiệu ứng theo mùa cho cả Giáng Sinh và Tết', () => {
    process.env.NEXT_PUBLIC_SEASONAL_THEME = 'tet'
    const seasonal = renderHook(() => useSeasonalEffects())
    const active = renderHook(() => useActiveSeason())
    const christmas = renderHook(() => useChristmasTheme())

    expect(seasonal.result.current.enabled).toBe(true)
    expect(active.result.current.season).toBe('tet')
    expect(christmas.result.current.enabled).toBe(false)

    act(() => {
      seasonal.result.current.toggle()
    })

    expect(seasonal.result.current.enabled).toBe(false)
    expect(active.result.current.season).toBe(null)
    expect(window.localStorage.getItem(SEASONAL_EFFECTS_STORAGE_KEY)).toBe('false')

    act(() => {
      seasonal.result.current.toggle()
    })

    expect(seasonal.result.current.enabled).toBe(true)
    expect(active.result.current.season).toBe('tet')
    expect(window.localStorage.getItem(SEASONAL_EFFECTS_STORAGE_KEY)).toBe('true')
  })
})
