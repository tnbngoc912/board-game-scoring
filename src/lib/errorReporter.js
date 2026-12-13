const CLIENT_DEDUP_MS = 10_000
const recentErrors = new Map()

/**
 * Gửi báo cáo lỗi client về Next.js server (/api/report-error) để chuyển tiếp lên Telegram.
 */
export function reportClientError(report) {
  if (typeof window === 'undefined') return
  if (report?.endpoint?.includes('/api/report-error')) return

  try {
    const message = String(report?.message || 'Unknown client error')
    const type = String(report?.type || 'CLIENT_ERROR')
    const key = `${type}|${report?.statusCode ?? ''}|${report?.endpoint ?? ''}|${message.slice(0, 100)}`
    const now = Date.now()
    const last = recentErrors.get(key)
    if (last && now - last < CLIENT_DEDUP_MS) {
      return
    }
    recentErrors.set(key, now)
    if (recentErrors.size > 100) {
      const oldest = recentErrors.keys().next().value
      if (oldest) recentErrors.delete(oldest)
    }

    void fetch('/api/report-error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        ...report,
        type,
        message,
        url: report?.url || window.location.href,
      }),
    }).catch(() => undefined)
  } catch {
    // Bỏ qua nếu reporter gặp lỗi
  }
}
