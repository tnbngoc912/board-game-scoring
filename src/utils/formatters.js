export function normalizeUiLocale(locale) {
  return locale === 'en' ? 'en' : 'vi'
}

export function getIntlLocale(locale) {
  return normalizeUiLocale(locale) === 'en' ? 'en-US' : 'vi-VN'
}

export function getDocumentLocale() {
  if (typeof document !== 'undefined') {
    const lang = document.documentElement?.lang
    if (lang && lang.toLowerCase().startsWith('en')) return 'en'
  }
  return 'vi'
}

export function formatShortDate(value, locale = getDocumentLocale()) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(getIntlLocale(locale))
}

export function formatDateTime(value, locale = getDocumentLocale(), options) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString(
    getIntlLocale(locale),
    options || {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    },
  )
}

export function formatNumber(value, locale = getDocumentLocale()) {
  return Number(value || 0).toLocaleString(getIntlLocale(locale))
}
