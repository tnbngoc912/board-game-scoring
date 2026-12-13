const DEFAULT_DEDUP_WINDOW_MS = 300_000
const MAX_DEDUP_ENTRIES = 500
const MAX_MESSAGE_LENGTH = 3900
const SENSITIVE_KEY_PATTERN =
  /pass(word)?|pwd|token|secret|auth(orization)?|cookie|api[-_]?key|jwt|credential|private[-_]?key|session/i

const dedupCache = new Map()

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function truncateText(input, maxLength) {
  const str = String(input)
  if (str.length <= maxLength) return str
  return `${str.slice(0, maxLength)}\n... (truncated)`
}

function redactString(value) {
  return String(value).replace(/(Bearer\s+)[A-Za-z0-9\-._~+/]+=*/gi, '$1[REDACTED]')
}

export function sanitizeData(value, depth = 0) {
  if (value === null || value === undefined) return value
  if (typeof value === 'string') return redactString(truncateText(value, 500))
  if (typeof value === 'number' || typeof value === 'boolean') return value
  if (depth >= 4) return '[MaxDepth]'

  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => sanitizeData(item, depth + 1))
  }

  if (typeof value === 'object') {
    const result = {}
    for (const [key, val] of Object.entries(value)) {
      result[key] = SENSITIVE_KEY_PATTERN.test(key)
        ? '[REDACTED]'
        : sanitizeData(val, depth + 1)
    }
    return result
  }

  return String(value)
}

function getDedupWindowMs() {
  const raw = process.env.TELEGRAM_DEDUP_WINDOW_MS
  if (!raw) return DEFAULT_DEDUP_WINDOW_MS
  const parsed = Number(raw)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_DEDUP_WINDOW_MS
}

function checkDedup(fingerprint, now) {
  const windowMs = getDedupWindowMs()
  if (windowMs === 0) return { allowed: true, suppressedCount: 0 }

  const existing = dedupCache.get(fingerprint)
  if (existing && now - existing.lastSentAt < windowMs) {
    existing.suppressedCount += 1
    return { allowed: false, suppressedCount: existing.suppressedCount }
  }

  const suppressedCount = existing?.suppressedCount ?? 0
  if (dedupCache.size >= MAX_DEDUP_ENTRIES) {
    const oldestKey = dedupCache.keys().next().value
    if (oldestKey) dedupCache.delete(oldestKey)
  }

  dedupCache.set(fingerprint, { lastSentAt: now, suppressedCount: 0 })
  return { allowed: true, suppressedCount }
}

function formatVietnamTime(date) {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

export async function sendTelegramFrontendAlert(payload) {
  try {
    if (process.env.TELEGRAM_ALERT_ENABLED === 'false') {
      return false
    }

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
    if (!token || !chatId) {
      return false
    }

    const source = payload.source || 'USER-FE'
    const fingerprint = [
      source,
      payload.type,
      payload.statusCode ?? '',
      payload.method ?? '',
      payload.endpoint ?? '',
      payload.url ?? '',
      String(payload.message || '').slice(0, 120),
    ].join('|')

    const { allowed, suppressedCount } = checkDedup(fingerprint, Date.now())
    if (!allowed) return false

    const icon = payload.statusCode && payload.statusCode < 500 ? '⚠️' : '🚨'
    const envName = process.env.NODE_ENV || 'development'
    const lines = [
      `${icon} <b>[${escapeHtml(source)}] ${escapeHtml(payload.type)}${payload.statusCode ? ` (${payload.statusCode})` : ''}</b>`,
      `<b>Env:</b> <code>${escapeHtml(envName)}</code> | <b>Time:</b> <code>${escapeHtml(formatVietnamTime(new Date()))}</code>`,
    ]

    if (payload.url) {
      lines.push(`<b>Page URL:</b> <code>${escapeHtml(truncateText(payload.url, 300))}</code>`)
    }

    if (payload.method || payload.endpoint) {
      const apiLine = `${payload.method || ''} ${payload.endpoint || ''}`.trim()
      lines.push(`<b>API:</b> <code>${escapeHtml(truncateText(apiLine, 300))}</code>`)
    }

    lines.push(`<b>Message:</b> ${escapeHtml(truncateText(redactString(payload.message), 600))}`)

    if (payload.extra !== undefined) {
      const safeExtra = JSON.stringify(sanitizeData(payload.extra), null, 2)
      lines.push(`<b>Context:</b>\n<pre>${escapeHtml(truncateText(safeExtra, 600))}</pre>`)
    }

    if (payload.stack) {
      lines.push(`<b>Stack:</b>\n<pre>${escapeHtml(truncateText(redactString(payload.stack), 1100))}</pre>`)
    }

    if (payload.userAgent) {
      lines.push(`<b>UA:</b> <code>${escapeHtml(truncateText(payload.userAgent, 180))}</code>`)
    }

    if (suppressedCount > 0) {
      lines.push(`🔁 <i>Đã gộp ${suppressedCount} lỗi trùng lặp trong ${Math.round(getDedupWindowMs() / 1000)}s qua</i>`)
    }

    const body = {
      chat_id: chatId,
      text: truncateText(lines.join('\n'), MAX_MESSAGE_LENGTH),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }

    const threadId = process.env.TELEGRAM_THREAD_ID?.trim()
    if (threadId && !Number.isNaN(Number(threadId))) {
      body.message_thread_id = Number(threadId)
    }

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(4000),
    })

    return res.ok
  } catch {
    return false
  }
}
