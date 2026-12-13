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

const barlow = Barlow_Semi_Condensed({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  // variable: '--font-barlow',
})

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.homeboard.fun').replace(/\/+$/, '');

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: "BGScore — Tính điểm Board Game online miễn phí",
    description: "Web tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại. Có sẵn bảng điểm nhiều tựa boardgame phổ biến và vòng quay chọn game ngẫu nhiên.",
    keywords: [
        "tính điểm board game",
        "ghi điểm boardgame",
        "chấm điểm board game",
        "bảng điểm boardgame",
        "app tính điểm board game",
        "lưu điểm board game",
        "board game online",
        "chọn board game ngẫu nhiên",
        "BGScore",
        "HomeBoard",
    ],
    applicationName: "BGScore",
    alternates: {
        canonical: "/",
    },
    manifest: "/manifest.webmanifest",
    icons: {
        icon: [
            { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
            { url: "/favicon.png?v=2", sizes: "64x64", type: "image/png" },
            { url: "/icon-192x192.png?v=2", sizes: "192x192", type: "image/png" },
            { url: "/icon-512x512.png?v=2", sizes: "512x512", type: "image/png" },
        ],
        shortcut: "/favicon.png?v=2",
        apple: [
            { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
        ],
    },
    openGraph: {
        title: "BGScore — Tính điểm Board Game online miễn phí",
        description: "Tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại. Có sẵn bảng điểm nhiều tựa boardgame phổ biến.",
        type: "website",
        locale: "vi_VN",
        siteName: "BGScore",
        url: SITE_URL,
        images: [
            {
                url: "/og-image.png?v=2",
                width: 1200,
                height: 1200,
                alt: "BGScore — Tính điểm Board Game online miễn phí",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "BGScore — Tính điểm Board Game online miễn phí",
        description: "Tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại.",
        images: ["/og-image.png?v=2"],
    },
    other: {
        "google-adsense-account": "ca-pub-4255488699019892",
    },
};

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
      name: 'BGScore',
      alternateName: ['BG Score', 'HomeBoard'],
      url: SITE_URL,
      inLanguage: 'vi-VN',
    },
    {
      '@type': 'WebApplication',
      name: 'BGScore',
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
            __html: `try{if(!sessionStorage.getItem('bg_splash_shown')){document.documentElement.classList.add('is-splash-active');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#93653f');}}catch(e){}`,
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




