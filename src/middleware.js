import { NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { LOCALE_COOKIE_NAME, resolveAutoRedirectLocale } from './i18n/detection'

const intlMiddleware = createMiddleware(routing)

export default function middleware(request) {
  const { pathname } = request.nextUrl
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value || ''
  const acceptLanguage = request.headers.get('accept-language') || ''
  const userAgent = request.headers.get('user-agent') || ''

  const targetLocale = resolveAutoRedirectLocale({
    method: request.method,
    pathname,
    cookieLocale,
    acceptLanguage,
    userAgent,
  })

  if (targetLocale === 'en') {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = pathname === '/' ? '/en' : `/en${pathname}`
    const response = NextResponse.redirect(redirectUrl, 307)
    response.headers.set('Vary', 'Accept-Language, Cookie')
    return response
  }

  const response = intlMiddleware(request)
  if (!pathname.startsWith('/en') && !pathname.startsWith('/vi')) {
    const existingVary = response.headers.get('Vary')
    if (!existingVary) {
      response.headers.set('Vary', 'Accept-Language, Cookie')
    } else if (!existingVary.toLowerCase().includes('accept-language')) {
      response.headers.set('Vary', `${existingVary}, Accept-Language, Cookie`)
    }
  }
  return response
}

export const config = {
  matcher: [
    // Khớp toàn bộ route trang, loại trừ tuyệt đối API proxy, Socket.IO, Next/Vercel internals,
    // tệp tĩnh có phần mở rộng (sw.js, workbox-*.js, firebase-messaging-sw.js, ads.txt,
    // robots.txt, sitemap.xml, manifest.webmanifest, ảnh/icon) và opengraph-image
    '/((?!api|socket\\.io|_next|_vercel|.*opengraph-image.*|.*\\..*).*)',
  ],
}
