import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, cleanup } from '@testing-library/react'
import { GlobalErrorMonitor } from '../../../src/components/notifications/GlobalErrorMonitor'
import { reportClientError } from '../../../src/lib/errorReporter'

vi.mock('../../../src/lib/errorReporter', () => ({
  reportClientError: vi.fn(),
}))

function dispatchUnhandledRejection(reason) {
  const event = new Event('unhandledrejection')
  Object.defineProperty(event, 'reason', { value: reason })
  window.dispatchEvent(event)
}

describe('GlobalErrorMonitor', () => {
  const originalOnLine = Object.getOwnPropertyDescriptor(window.navigator, 'onLine')

  beforeEach(() => {
    vi.clearAllMocks()
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      value: true,
    })
  })

  afterEach(() => {
    cleanup()
    if (originalOnLine) {
      Object.defineProperty(window.navigator, 'onLine', originalOnLine)
    }
  })

  it('bỏ qua DOMException NetworkError không có stack ("A network error occurred.")', () => {
    render(<GlobalErrorMonitor />)

    const err = new DOMException('A network error occurred.', 'NetworkError')
    Object.defineProperty(err, 'stack', { value: undefined, configurable: true })

    dispatchUnhandledRejection(err)

    expect(reportClientError).not.toHaveBeenCalled()
  })

  it('bỏ qua AbortError kể cả khi có stack', () => {
    render(<GlobalErrorMonitor />)

    const err = new Error('The user aborted a request.')
    err.name = 'AbortError'

    dispatchUnhandledRejection(err)

    expect(reportClientError).not.toHaveBeenCalled()
  })

  it('bỏ qua lỗi mạng khi trình duyệt đang offline', () => {
    Object.defineProperty(window.navigator, 'onLine', {
      configurable: true,
      value: false,
    })

    render(<GlobalErrorMonitor />)

    const err = new TypeError('Failed to fetch')
    dispatchUnhandledRejection(err)

    expect(reportClientError).not.toHaveBeenCalled()
  })

  it('vẫn báo cáo lỗi mạng nếu đang online và có stack trace từ ứng dụng', () => {
    render(<GlobalErrorMonitor />)

    const err = new TypeError('Failed to fetch')
    dispatchUnhandledRejection(err)

    expect(reportClientError).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'UNHANDLED_REJECTION',
        message: 'Failed to fetch',
        stack: expect.any(String),
        extra: expect.objectContaining({
          reasonName: 'TypeError',
          isOnline: true,
          visibilityState: document.visibilityState,
        }),
      }),
    )
  })

  it('báo cáo lỗi JS thông thường kèm stack và ngữ cảnh debug', () => {
    render(<GlobalErrorMonitor />)

    const err = new RangeError('Invalid game index')
    dispatchUnhandledRejection(err)

    expect(reportClientError).toHaveBeenCalledTimes(1)
    expect(reportClientError).toHaveBeenCalledWith({
      type: 'UNHANDLED_REJECTION',
      message: 'Invalid game index',
      stack: err.stack,
      extra: {
        reasonName: 'RangeError',
        isOnline: true,
        visibilityState: document.visibilityState,
      },
    })
  })
})
