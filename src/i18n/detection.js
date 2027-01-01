import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './routing'

export const LOCALE_COOKIE_NAME = 'NEXT_LOCALE'

const SEO_BOT_UA_REGEX =
  /(googlebot|adsbot-google|mediapartners-google|google-inspectiontool|googleother|bingbot|bingpreview|slurp|duckduckbot|baiduspider|yandexbot|applebot|facebookexternalhit|facebot|twitterbot|linkedinbot|whatsapp|telegrambot|zalo|discordbot|slackbot|pinterest|ahrefsbot|semrushbot|mj12bot|petalbot|bytespider|gptbot|oai-searchbot|claudebot|perplexitybot|chrome-lighthouse|lighthouse|gtmetrix|pingdom)/i

export function isSupportedLocale(value) {
  return typeof value === 'string' && SUPPORTED_LOCALES.includes(value)
}

export function isSeoBotUserAgent(userAgent) {
  if (!userAgent || typeof userAgent !== 'string') return false
  return SEO_BOT_UA_REGEX.test(userAgent)
}

export function hasExplicitLocalePrefix(pathname) {
  if (!pathname || typeof pathname !== 'string') return false
  return SUPPORTED_LOCALES.some(
    (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`),
  )
}

export function isViOnlyPath(pathname) {
  if (!pathname || typeof pathname !== 'string') return false
  return pathname === '/guides' || pathname.startsWith('/guides/')
}

/**
 * Phân tích header Accept-Language (RFC 9110) để chọn 'vi' hay 'en':
 * - Nếu trống hoặc chỉ '*' -> mặc định 'vi'
 * - Nếu có 'vi' với trọng số cao hơn hoặc bằng mọi ngôn ngữ khác (đứng đầu nhóm ưu tiên) -> 'vi'
 * - Nếu ngôn ngữ ưu tiên cao nhất không phải 'vi' (ví dụ en-US, en, ja, ko, fr...) -> 'en'
 */
export function parseAcceptLanguageLocale(acceptLanguage) {
  if (!acceptLanguage || typeof acceptLanguage !== 'string') {
    return DEFAULT_LOCALE
  }

  const parsed = acceptLanguage
    .split(',')
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(';')
      const tag = (rawTag || '').trim().toLowerCase()
      if (!tag || tag === '*') return null

      let q = 1
      for (const param of params) {
        const [k, v] = param.trim().split('=')
        if (k === 'q' && v !== undefined) {
          const num = Number.parseFloat(v)
          if (!Number.isNaN(num)) q = num
        }
      }
      if (q <= 0) return null

      const primary = tag.split('-')[0]
      return { primary, q, index }
    })
    .filter(Boolean)

  if (parsed.length === 0) {
    return DEFAULT_LOCALE
  }

  parsed.sort((a, b) => (b.q !== a.q ? b.q - a.q : a.index - b.index))

  const top = parsed[0]
  return top.primary === 'vi' ? 'vi' : 'en'
}

/**
 * Quyết định có cần redirect tự động sang '/en' ở Edge Middleware hay không.
 * Trả về 'en' nếu cần redirect, hoặc null để giữ nguyên luồng xử lý mặc định.
 */
export function resolveAutoRedirectLocale({
  method = 'GET',
  pathname = '/',
  cookieLocale = '',
  acceptLanguage = '',
  userAgent = '',
} = {}) {
  const upperMethod = String(method || 'GET').toUpperCase()
  if (upperMethod !== 'GET' && upperMethod !== 'HEAD') return null
  if (hasExplicitLocalePrefix(pathname)) return null
  if (isViOnlyPath(pathname)) return null
  if (isSeoBotUserAgent(userAgent)) return null

  const normalizedCookie = typeof cookieLocale === 'string' ? cookieLocale.trim().toLowerCase() : ''
  if (isSupportedLocale(normalizedCookie)) {
    return normalizedCookie === 'en' ? 'en' : null
  }

  const detected = parseAcceptLanguageLocale(acceptLanguage)
  return detected === 'en' ? 'en' : null
}
