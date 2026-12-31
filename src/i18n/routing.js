import { defineRouting } from 'next-intl/routing'

export const SUPPORTED_LOCALES = ['vi', 'en']
export const DEFAULT_LOCALE = 'vi'

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'as-needed',
  // Tắt auto-detect redirect ở middleware để Googlebot (Accept-Language: en-US)
  // luôn nhận 200 OK tiếng Việt tại "/" mà không bị redirect sang "/en"
  localeDetection: false,
})
