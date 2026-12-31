import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, cleanup } from '@testing-library/react'
import ErrorPage from '../../../src/app/[locale]/error'
import GlobalError from '../../../src/app/global-error'
import { reportClientError } from '../../../src/lib/errorReporter'
import {
  browserNavigation,
  isChunkLoadError,
  recoverFromChunkLoadError,
  __resetChunkReloadStateForTests,
} from '../../../src/lib/chunkLoadRecovery'

vi.mock('../../../src/lib/errorReporter', () => ({
  reportClientError: vi.fn(),
}))

function createChunkTimeoutError() {
  const err = new Error(
    'Loading chunk 4730 failed.\n(timeout: https://www.homeboard.fun/_next/static/chunks/app/games/page-6bebfcd1d5ce8d32.js)',
  )
  err.name = 'ChunkLoadError'
  return err
}

describe('chunkLoadRecovery & Error Boundaries', () => {
  const originalOnLine = Object.getOwnPropertyDescriptor(window.navigator, 'onLine')
  let reloadSpy

  beforeEach(() => {
    vi.clearAllMocks()
    window.sessionStorage.clear()
    __resetChunkReloadStateForTests()
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      value: true,
    })
    window.history.replaceState({}, '', '/games')
    reloadSpy = vi.spyOn(browserNavigation, 'reload').mockImplementation(() => {})
  })

  afterEach(() => {
    cleanup()
    window.sessionStorage.clear()
    __resetChunkReloadStateForTests()
    reloadSpy?.mockRestore()
    if (originalOnLine) {
      Object.defineProperty(window.navigator, 'onLine', originalOnLine)
    }
  })

  it('nhận diện đúng các biến thể ChunkLoadError', () => {
    expect(isChunkLoadError(createChunkTimeoutError())).toBe(true)
    expect(isChunkLoadError(new Error('Loading CSS chunk 123 failed.'))).toBe(true)
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module: /x.js'))).toBe(true)
    expect(isChunkLoadError(new TypeError('Cannot read properties of undefined'))).toBe(false)
    expect(isChunkLoadError(null)).toBe(false)
  })

  it('cho phép reload lại sau khi hết cửa sổ cooldown 30 giây', () => {
    const first = recoverFromChunkLoadError({ now: 1_000 })
    expect(first).toBe('reloading')
    expect(reloadSpy).toHaveBeenCalledTimes(1)

    // Giả lập trình duyệt đã tải lại trang mới (JS runtime mới)
    __resetChunkReloadStateForTests()

    // Vẫn trong cửa sổ 30s -> không reload nữa
    const second = recoverFromChunkLoadError({ now: 15_000 })
    expect(second).toBe('exhausted')
    expect(reloadSpy).toHaveBeenCalledTimes(1)

    // Sau 30s -> cho phép tự reload lại
    const third = recoverFromChunkLoadError({ now: 32_000 })
    expect(third).toBe('reloading')
    expect(reloadSpy).toHaveBeenCalledTimes(2)
  })

  it('ErrorPage: tự reload 1 lần và không gửi cảnh báo Telegram ở lần gặp ChunkLoadError đầu tiên', () => {
    const reset = vi.fn()
    render(<ErrorPage error={createChunkTimeoutError()} reset={reset} />)

    expect(reloadSpy).toHaveBeenCalledTimes(1)
    expect(reportClientError).not.toHaveBeenCalled()
    expect(reset).not.toHaveBeenCalled()
  })

  it('ErrorPage: nếu sau khi đã reload vẫn tiếp tục ChunkLoadError thì không reload lặp và gửi báo cáo Telegram', () => {
    const reset = vi.fn()
    const error = createChunkTimeoutError()

    // Lần 1: tự reload
    const firstMount = render(<ErrorPage error={error} reset={reset} />)
    expect(reloadSpy).toHaveBeenCalledTimes(1)
    expect(reportClientError).not.toHaveBeenCalled()
    firstMount.unmount()

    // Giả lập trình duyệt đã reload sang phiên mới nhưng vẫn gặp lại lỗi trong cửa sổ cooldown
    __resetChunkReloadStateForTests()

    const { getByRole, getByText } = render(<ErrorPage error={error} reset={reset} />)
    expect(reloadSpy).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'REACT_ERROR_BOUNDARY',
        message: error.message,
        extra: expect.objectContaining({
          chunkReloadAttempted: true,
          isOnline: true,
        }),
      }),
    )

    expect(getByText('Không thể tải tài nguyên trang')).toBeInTheDocument()
    fireEvent.click(getByRole('button', { name: 'Tải lại trang' }))
    expect(reloadSpy).toHaveBeenCalledTimes(2)
    expect(reset).not.toHaveBeenCalled()
  })

  it('ErrorPage: khi đang offline và gặp ChunkLoadError thì không auto-reload và không gửi cảnh báo Telegram', () => {
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      value: false,
    })

    render(<ErrorPage error={createChunkTimeoutError()} reset={vi.fn()} />)

    expect(reloadSpy).not.toHaveBeenCalled()
    expect(reportClientError).not.toHaveBeenCalled()
  })

  it('ErrorPage: lỗi thường vẫn gửi cảnh báo ngay và nút Thử lại gọi reset()', () => {
    const reset = vi.fn()
    const error = new Error('Unexpected render crash')
    error.digest = 'digest-123'

    const { getByRole } = render(<ErrorPage error={error} reset={reset} />)

    expect(reloadSpy).not.toHaveBeenCalled()
    expect(reportClientError).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledWith({
      type: 'REACT_ERROR_BOUNDARY',
      message: 'Unexpected render crash',
      stack: error.stack,
      extra: { digest: 'digest-123' },
    })

    fireEvent.click(getByRole('button', { name: 'Thử lại' }))
    expect(reset).toHaveBeenCalledTimes(1)
  })

  it('GlobalError: tự reload lần đầu và chỉ báo REACT_GLOBAL_ERROR nếu sau reload vẫn lỗi', () => {
    const reset = vi.fn()
    const error = createChunkTimeoutError()

    const first = render(<GlobalError error={error} reset={reset} />)
    expect(reloadSpy).toHaveBeenCalledTimes(1)
    expect(reportClientError).not.toHaveBeenCalled()
    first.unmount()

    __resetChunkReloadStateForTests()

    render(<GlobalError error={error} reset={reset} />)
    expect(reloadSpy).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'REACT_GLOBAL_ERROR',
        message: error.message,
        extra: expect.objectContaining({
          chunkReloadAttempted: true,
          isOnline: true,
        }),
      }),
    )
  })
})
