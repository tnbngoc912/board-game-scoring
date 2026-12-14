import { Barlow_Semi_Condensed } from 'next/font/google'
import Script from 'next/script'
import '../index.css'
import { ScrollRestorer } from '../components/navigation/ScrollRestorer'
import { FcmForegroundListener } from '../components/notifications/FcmForegroundListener'
import { GlobalErrorMonitor } from '../components/notifications/GlobalErrorMonitor'
import { IosInstallPrompt } from '../components/IosInstallPrompt'
import { SplashScreen } from '../components/ui/SplashScreen'
import { ChristmasSnowfall } from '../components/ui/ChristmasSnowfall'
import { TetPetalsFall } from '../components/ui/TetPetalsFall'
import { buildPageMetadata, fetchSeoPagesConfig } from '../lib/seo'

const barlow = Barlow_Semi_Condensed({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  // variable: '--font-barlow',
})

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.homeboard.fun').replace(/\/+$/, '');

export async function generateMetadata() {
  const seoPages = await fetchSeoPagesConfig()

  return buildPageMetadata('home', seoPages, {
    metadataBase: new URL(SITE_URL),
    applicationName: 'HomeBoard',
    alternates: {
      canonical: '/',
    },
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.svg?v=3', type: 'image/svg+xml' },
        { url: '/favicon-48x48.png?v=3', sizes: '48x48', type: 'image/png' },
        { url: '/favicon-96x96.png?v=3', sizes: '96x96', type: 'image/png' },
        { url: '/favicon-192x192.png?v=3', sizes: '192x192', type: 'image/png' },
      ],
      shortcut: '/favicon-48x48.png?v=3',
      apple: [
        { url: '/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' },
      ],
    },
    openGraph: {
      url: SITE_URL,
    },
    other: {
      'google-adsense-account': 'ca-pub-4255488699019892',
    },
  })
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#f5eedf',
  minimumScale: 1,
  viewportFit: 'cover',
}

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'HomeBoard',
      alternateName: ['HomeBoard.fun', 'BGScore'],
      url: SITE_URL,
      inLanguage: 'vi-VN',
    },
    {
      '@type': 'WebApplication',
      name: 'BGScore — HomeBoard',
      url: SITE_URL,
      applicationCategory: 'GameApplication',
      operatingSystem: 'All',
      inLanguage: 'vi-VN',
      description:
        'Ứng dụng web tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'VND',
      },
    },
  ],
}

export default function RootLayout({ children }) {
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID

  return (
    <html lang="vi" className={barlow.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var raw=localStorage.getItem('scorekeeper-auth');var hasAuth=false;if(raw){var p=JSON.parse(raw);hasAuth=Boolean(p&&p.state&&p.state.token);}if(hasAuth){document.documentElement.classList.add('is-auth-boot');}var isStandalone=window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches;if((hasAuth||isStandalone)&&!sessionStorage.getItem('bg_splash_shown')){document.documentElement.classList.add('is-splash-active');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#93653f');}}catch(e){}`,
          }}
        />
      </head>
      <ScrollRestorer />
      <body className={barlow.className} suppressHydrationWarning>
        {adsenseClientId ? (
          <Script
            id="google-adsense"
            strategy="afterInteractive"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        ) : null}
        <SplashScreen />
        <ChristmasSnowfall />
        <TetPetalsFall />
        <GlobalErrorMonitor />
        <FcmForegroundListener />
        {children}
        <IosInstallPrompt />
      </body>
    </html>
  )
}




