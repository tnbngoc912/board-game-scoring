import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { isChristmasSeason, useChristmasTheme } from '../../../src/hooks/useChristmasTheme'

describe('useChristmasTheme', () => {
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

  it('hỗ trợ toggle bật/tắt và lưu vào localStorage', () => {
    process.env.NEXT_PUBLIC_CHRISTMAS_THEME = 'true'
    const { result } = renderHook(() => useChristmasTheme())

    expect(result.current.isSeason).toBe(true)
    expect(result.current.enabled).toBe(true)

    act(() => {
      result.current.toggle()
    })

    expect(result.current.enabled).toBe(false)
    expect(window.localStorage.getItem('bg_christmas_enabled')).toBe('false')

    act(() => {
      result.current.toggle()
    })

    expect(result.current.enabled).toBe(true)
    expect(window.localStorage.getItem('bg_christmas_enabled')).toBe('true')
  })
})
