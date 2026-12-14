export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/games', '/random', '/privacy-policy', '/terms', '/about'],
        disallow: ['/api/', '/login', '/account', '/change-password', '/forgot-password'],
      },
    ],
    sitemap: 'https://www.homeboard.fun/sitemap.xml',
  }
}
