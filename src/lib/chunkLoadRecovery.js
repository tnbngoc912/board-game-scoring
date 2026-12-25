const CHUNK_RELOAD_STORAGE_KEY = 'bg_chunk_reload_state'
const CHUNK_RELOAD_COOLDOWN_MS = 30_000

const CHUNK_LOAD_ERROR_PATTERN =
  /Loading (?:CSS )?chunk [\w-]+ failed|ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed/i

let isReloadingCurrentPage = false

export function isChunkLoadError(error) {
  if (!error) return false

  if (typeof error === 'string') {
    return CHUNK_LOAD_ERROR_PATTERN.test(error)
  }

  if (typeof error === 'object') {
    if (error.name === 'ChunkLoadError') {
      return true
    }

    if (typeof error.message === 'string' && CHUNK_LOAD_ERROR_PATTERN.test(error.message)) {
      return true
    }

    if (typeof error.stack === 'string' && /^ChunkLoadError\b/m.test(error.stack)) {
      return true
    }
  }

  return false
}

export const browserNavigation = {
  reload() {
    if (typeof window === 'undefined') return
    window.location.reload()
  },
}

export function __resetChunkReloadStateForTests() {
  isReloadingCurrentPage = false
}

/**
 * Thử tự động tải lại trang tối đa 1 lần trong cửa sổ cooldown cho mỗi URL khi gặp ChunkLoadError.
 * Trả về:
 * - 'offline': trình duyệt đang mất mạng, không reload và không cần báo Telegram
 * - 'reloading': đã kích hoạt reload tự động (hoặc đang chờ reload trong cùng phiên trang)
 * - 'exhausted': vừa reload trước đó mà vẫn lỗi (hoặc không lưu được sessionStorage chống lặp)
 */
export function recoverFromChunkLoadError({
  reload = () => browserNavigation.reload(),
  now = Date.now(),
} = {}) {
  if (typeof window === 'undefined') {
    return 'exhausted'
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return 'offline'
  }

  if (isReloadingCurrentPage) {
    return 'reloading'
  }

  const currentPath = `${window.location.pathname}${window.location.search}`

  try {
    const raw = window.sessionStorage.getItem(CHUNK_RELOAD_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (
        parsed &&
        parsed.path === currentPath &&
        typeof parsed.at === 'number' &&
        now - parsed.at < CHUNK_RELOAD_COOLDOWN_MS
      ) {
        return 'exhausted'
      }
    }

    window.sessionStorage.setItem(
      CHUNK_RELOAD_STORAGE_KEY,
      JSON.stringify({ path: currentPath, at: now }),
    )
  } catch {
    return 'exhausted'
  }

  isReloadingCurrentPage = true
  reload()
  return 'reloading'
}

export function buildErrorBoundaryExtra(error, extra = {}) {
  const result = { ...extra }

  if (error?.digest) {
    result.digest = error.digest
  }
  if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
    result.isOnline = navigator.onLine
  }
  if (typeof document !== 'undefined' && document.visibilityState) {
    result.visibilityState = document.visibilityState
  }

  return Object.keys(result).length > 0 ? result : undefined
}
