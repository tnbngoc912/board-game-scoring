import { describe, expect, it } from 'vitest'
import {
  hasExplicitLocalePrefix,
  isSeoBotUserAgent,
  isViOnlyPath,
  parseAcceptLanguageLocale,
  resolveAutoRedirectLocale,
} from '../../../src/i18n/detection'

describe('i18n smart locale detection', () => {
  describe('isSeoBotUserAgent', () => {
    it('nhận diện các crawler SEO và social preview phổ biến', () => {
      const bots = [
        'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
        'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
        'Twitterbot/1.0',
        'ZaloPC-win32-24v451',
        'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)',
        'Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)',
      ]
      for (const ua of bots) {
        expect(isSeoBotUserAgent(ua)).toBe(true)
      }
    })

    it('không chặn trình duyệt người dùng thật (Chrome, Safari, iOS)', () => {
      const browsers = [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        '',
      ]
      for (const ua of browsers) {
        expect(isSeoBotUserAgent(ua)).toBe(false)
      }
    })
  })

  describe('parseAcceptLanguageLocale', () => {
    it('trả về vi khi header rỗng, wildcard hoặc ưu tiên tiếng Việt', () => {
      expect(parseAcceptLanguageLocale('')).toBe('vi')
      expect(parseAcceptLanguageLocale('*')).toBe('vi')
      expect(parseAcceptLanguageLocale('vi-VN,vi;q=0.9,en-US;q=0.8,en;q=0.7')).toBe('vi')
      expect(parseAcceptLanguageLocale('en-US;q=0.8,vi-VN;q=0.9')).toBe('vi')
    })

    it('trả về en khi trình duyệt/thiết bị ưu tiên tiếng Anh hoặc ngôn ngữ quốc tế khác', () => {
      expect(parseAcceptLanguageLocale('en-US,en;q=0.9')).toBe('en')
      expect(parseAcceptLanguageLocale('en-GB,en;q=0.9,vi;q=0.5')).toBe('en')
      expect(parseAcceptLanguageLocale('ja-JP,ja;q=0.9,en-US;q=0.8')).toBe('en')
      expect(parseAcceptLanguageLocale('fr-FR,fr;q=0.9')).toBe('en')
    })
  })

  describe('path guards', () => {
    it('phát hiện đúng prefix locale tường minh và đường dẫn chỉ tiếng Việt', () => {
      expect(hasExplicitLocalePrefix('/en')).toBe(true)
      expect(hasExplicitLocalePrefix('/en/games/azul')).toBe(true)
      expect(hasExplicitLocalePrefix('/vi/login')).toBe(true)
      expect(hasExplicitLocalePrefix('/english')).toBe(false)
      expect(hasExplicitLocalePrefix('/games')).toBe(false)

      expect(isViOnlyPath('/guides')).toBe(true)
      expect(isViOnlyPath('/guides/top-board-game-2-nguoi')).toBe(true)
      expect(isViOnlyPath('/games')).toBe(false)
    })
  })

  describe('resolveAutoRedirectLocale', () => {
    const safariUa =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
    const googlebotUa =
      'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'

    it('miễn trừ tuyệt đối Googlebot dù gửi Accept-Language: en-US', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/',
          acceptLanguage: 'en-US,en;q=0.9',
          userAgent: googlebotUa,
        }),
      ).toBeNull()
    })

    it('tự chuyển sang en cho người dùng thật dùng thiết bị tiếng Anh / quốc tế lần đầu', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/',
          acceptLanguage: 'en-US,en;q=0.9',
          userAgent: safariUa,
        }),
      ).toBe('en')

      expect(
        resolveAutoRedirectLocale({
          pathname: '/games/wingspan',
          acceptLanguage: 'ja-JP,ja;q=0.9',
          userAgent: safariUa,
        }),
      ).toBe('en')
    })

    it('giữ nguyên vi cho người dùng dùng trình duyệt tiếng Việt lần đầu', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/',
          acceptLanguage: 'vi-VN,vi;q=0.9,en-US;q=0.8',
          userAgent: safariUa,
        }),
      ).toBeNull()
    })

    it('tôn trọng cookie NEXT_LOCALE=vi ngay cả khi máy cài tiếng Anh', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/login',
          cookieLocale: 'vi',
          acceptLanguage: 'en-US,en;q=0.9',
          userAgent: safariUa,
        }),
      ).toBeNull()
    })

    it('nhớ cookie NEXT_LOCALE=en ngay cả khi mở lại / (PWA) trên máy cài tiếng Việt', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/',
          cookieLocale: 'en',
          acceptLanguage: 'vi-VN,vi;q=0.9',
          userAgent: safariUa,
        }),
      ).toBe('en')
    })

    it('không redirect cho /guides, URL đã có prefix locale, hoặc method không phải GET/HEAD', () => {
      expect(
        resolveAutoRedirectLocale({
          pathname: '/guides',
          cookieLocale: 'en',
          acceptLanguage: 'en-US',
          userAgent: safariUa,
        }),
      ).toBeNull()

      expect(
        resolveAutoRedirectLocale({
          pathname: '/en/login',
          cookieLocale: 'en',
          acceptLanguage: 'en-US',
          userAgent: safariUa,
        }),
      ).toBeNull()

      expect(
        resolveAutoRedirectLocale({
          method: 'POST',
          pathname: '/login',
          cookieLocale: 'en',
          acceptLanguage: 'en-US',
          userAgent: safariUa,
        }),
      ).toBeNull()
    })
  })
})
