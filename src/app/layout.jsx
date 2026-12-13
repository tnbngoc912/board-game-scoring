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

const appUrl = process.env.NEXT_PUBLIC_VERCEL_URL
    ? (process.env.NEXT_PUBLIC_VERCEL_URL.startsWith('http')
        ? process.env.NEXT_PUBLIC_VERCEL_URL
        : `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`)
    : 'http://localhost:3000';

export const metadata = {
    metadataBase: new URL(appUrl),
    title: "BG Score",
    description: "Ứng dụng lưu điểm BoardGame",
    applicationName: "BGScore",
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
        title: "BG Score",
        description: "Ứng dụng lưu điểm BoardGame",
        type: "website",
        url: appUrl,
        images: [
            {
                url: "/og-image.png?v=2",
                width: 1200,
                height: 1200,
                alt: "Ứng dụng lưu điểm BoardGame",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "BG Score",
        description: "Ứng dụng lưu điểm BoardGame",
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

export default function RootLayout({ children }) {
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID

  return (
    <html lang="vi" className={barlow.variable} suppressHydrationWarning>
      <head>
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




