import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  matcher: [
    // Khớp toàn bộ route trang, loại trừ tuyệt đối API proxy, Socket.IO, Next/Vercel internals,
    // tệp tĩnh có phần mở rộng (sw.js, workbox-*.js, firebase-messaging-sw.js, ads.txt,
    // robots.txt, sitemap.xml, manifest.webmanifest, ảnh/icon) và opengraph-image
    '/((?!api|socket\\.io|_next|_vercel|.*opengraph-image.*|.*\\..*).*)',
  ],
}
