export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/games', '/random', '/privacy-policy', '/terms', '/about', '/login'],
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://www.homeboard.fun/sitemap.xml',
  }
}
