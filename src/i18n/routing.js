import { defineRouting } from 'next-intl/routing'

export const SUPPORTED_LOCALES = ['vi', 'en']
export const DEFAULT_LOCALE = 'vi'

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'as-needed',
  // Tắt auto-detect mặc định của next-intl để src/middleware.js kiểm soát chặt:
  // miễn trừ crawler SEO (Googlebot luôn nhận 200 OK VI tại "/"), giữ /guides chỉ VI,
  // ưu tiên cookie NEXT_LOCALE rồi mới auto-detect Accept-Language cho người dùng thật.
  localeDetection: false,
})
