import { Barlow_Semi_Condensed } from 'next/font/google'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import '../../index.css'
import { routing } from '../../i18n/routing'
import { LocaleSync } from '../../components/i18n/LocaleSync'
import { ScrollRestorer } from '../../components/navigation/ScrollRestorer'
import { FcmForegroundListener } from '../../components/notifications/FcmForegroundListener'
import { GlobalErrorMonitor } from '../../components/notifications/GlobalErrorMonitor'
import { IosInstallPrompt } from '../../components/IosInstallPrompt'
import { SplashScreen } from '../../components/ui/SplashScreen'
import { ChristmasSnowfall } from '../../components/ui/ChristmasSnowfall'
import { TetPetalsFall } from '../../components/ui/TetPetalsFall'
import { buildLocaleAlternates, buildPageMetadata, fetchSeoPagesConfig } from '../../lib/seo'

const barlow = Barlow_Semi_Condensed({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.homeboard.fun').replace(/\/+$/, '')

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale: rawLocale } = await params
  const locale = hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale
  const seoPages = await fetchSeoPagesConfig({ locale })

  return buildPageMetadata(
    'home',
    seoPages,
    {
      metadataBase: new URL(SITE_URL),
      applicationName: 'HomeBoard',
      alternates: buildLocaleAlternates('/', locale),
      manifest: '/manifest.webmanifest',
      icons: {
        icon: [
          { url: '/favicon-192x192.png?v=4', sizes: '192x192', type: 'image/png' },
          { url: '/favicon-96x96.png?v=4', sizes: '96x96', type: 'image/png' },
          { url: '/favicon-48x48.png?v=4', sizes: '48x48', type: 'image/png' },
        ],
        shortcut: '/favicon-96x96.png?v=4',
        apple: [
          { url: '/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' },
        ],
      },
      openGraph: {
        url: locale === 'en' ? `${SITE_URL}/en` : SITE_URL,
      },
      other: {
        'google-adsense-account': 'ca-pub-4255488699019892',
      },
    },
    locale,
  )
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#f5eedf',
  minimumScale: 1,
  viewportFit: 'cover',
}

function buildSiteJsonLd(locale) {
  const isEn = locale === 'en'
  const pageUrl = isEn ? `${SITE_URL}/en` : SITE_URL
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'HomeBoard',
        alternateName: ['HomeBoardFun', 'HomeBoard.fun', 'BGScore'],
        url: pageUrl,
        inLanguage: isEn ? 'en-US' : 'vi-VN',
      },
      {
        '@type': 'WebApplication',
        name: 'BGScore — HomeBoard',
        url: pageUrl,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        inLanguage: isEn ? 'en-US' : 'vi-VN',
        description: isEn
          ? 'Free mobile-friendly board game scorekeeper and play log for your playgroup.'
          : 'Ứng dụng web tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: isEn ? 'USD' : 'VND',
        },
      },
    ],
  }
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
  const siteJsonLd = buildSiteJsonLd(locale)

  return (
    <html lang={locale} className={barlow.variable} suppressHydrationWarning>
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
      <body className={barlow.className} suppressHydrationWarning>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <LocaleSync />
          <ScrollRestorer />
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
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
