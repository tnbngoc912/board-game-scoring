import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import {
  isChristmasSeason,
  SEASONAL_EFFECTS_STORAGE_KEY,
  useChristmasTheme,
  useSeasonalEffects,
} from '../../../src/hooks/useChristmasTheme'

describe('useChristmasTheme & useSeasonalEffects', () => {
  const originalEnv = process.env.NEXT_PUBLIC_CHRISTMAS_THEME

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_CHRISTMAS_THEME
    window.localStorage.clear()
  })

  afterEach(() => {
    if (originalEnv === undefined) {
      delete process.env.NEXT_PUBLIC_CHRISTMAS_THEME
    } else {
      process.env.NEXT_PUBLIC_CHRISTMAS_THEME = originalEnv
    }
  })

  it('tự động nhận diện mùa Giáng Sinh từ 1/12 đến 5/1', () => {
    expect(isChristmasSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isChristmasSeason(new Date(2026, 11, 25))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 5))).toBe(true)
    expect(isChristmasSeason(new Date(2027, 0, 6))).toBe(false)
    expect(isChristmasSeason(new Date(2026, 6, 15))).toBe(false)
  })

  it('hỗ trợ toggle bật/tắt chung hiệu ứng theo mùa và đồng bộ với useChristmasTheme', () => {
    process.env.NEXT_PUBLIC_CHRISTMAS_THEME = 'true'
    const seasonal = renderHook(() => useSeasonalEffects())
    const christmas = renderHook(() => useChristmasTheme())

    expect(seasonal.result.current.enabled).toBe(true)
    expect(christmas.result.current.enabled).toBe(true)

    act(() => {
      seasonal.result.current.toggle()
    })

    expect(seasonal.result.current.enabled).toBe(false)
    expect(christmas.result.current.enabled).toBe(false)
    expect(window.localStorage.getItem(SEASONAL_EFFECTS_STORAGE_KEY)).toBe('false')

    act(() => {
      seasonal.result.current.toggle()
    })

    expect(seasonal.result.current.enabled).toBe(true)
    expect(christmas.result.current.enabled).toBe(true)
    expect(window.localStorage.getItem(SEASONAL_EFFECTS_STORAGE_KEY)).toBe('true')
  })
})
