import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '../../../i18n/navigation'
import Image from 'next/image'
import '../../../styles/features/public-legal.css'
import {
  buildLocaleAlternates,
  buildLocalizedUrl,
  buildPageMetadata,
  fetchSeoPagesConfig,
} from '../../../lib/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const seoPages = await fetchSeoPagesConfig({ locale })
  const pageUrl = buildLocalizedUrl('/about', locale)

  return buildPageMetadata(
    'about',
    seoPages,
    {
      alternates: buildLocaleAlternates('/about', locale),
      openGraph: {
        url: pageUrl,
      },
    },
    locale,
  )
}

export default async function AboutPage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'public.about' })
  const tNav = await getTranslations({ locale, namespace: 'public.nav' })

  return (
    <div className="legal-page">
      <div className="legal-topbar-shell">
        <header className="legal-topbar">
          <Link href="/" className="legal-brand" aria-label={tNav('homeAria')}>
            <Image
              src="/logo.png"
              alt="HomeBoard"
              width={34}
              height={34}
              unoptimized
              priority
              className="legal-brand-logo"
            />
            <span>HomeBoard</span>
          </Link>
          <nav className="legal-nav" aria-label={tNav('legalAria')}>
            <Link href="/games" className="legal-nav-link">
              {tNav('gamesLibraryCap')}
            </Link>
            <Link href="/random" className="legal-nav-link">
              {tNav('wheel')}
            </Link>
            <Link href="/about" className="legal-nav-link active">
              {tNav('about')}
            </Link>
            <Link href="/privacy-policy" className="legal-nav-link">
              {tNav('privacyShort')}
            </Link>
            <Link href="/terms" className="legal-nav-link">
              {tNav('termsShort')}
            </Link>
          </nav>
        </header>
      </div>

      <div className="legal-container">

        <main className="legal-card">
          <div className="legal-header">
            <span className="legal-badge">{t('badge')}</span>
            <h1 className="legal-title">{t('title')}</h1>
            <p className="legal-subtitle">
              {t('subtitle')}
            </p>
          </div>

          <section className="legal-section">
            <h2>{t('whatTitle')}</h2>
            <p>
              <strong>BGScore</strong> {t('whatP1Middle')} <strong>HomeBoard</strong>{t('whatP1Suffix')}
            </p>
          </section>

          <section className="legal-section">
            <h2>{t('featuresTitle')}</h2>
            <div className="about-feature-grid">
              <article className="about-feature-item">
                <h3>{t('f1Title')}</h3>
                <p>{t('f1Desc')}</p>
              </article>
              <article className="about-feature-item">
                <h3>{t('f2Title')}</h3>
                <p>{t('f2Desc')}</p>
              </article>
              <article className="about-feature-item">
                <h3>{t('f3Title')}</h3>
                <p>{t('f3Desc')}</p>
              </article>
              <article className="about-feature-item">
                <h3>{t('f4Title')}</h3>
                <p>{t('f4Desc')}</p>
              </article>
            </div>

            <div className="legal-cta-group">
              <Link href="/games" className="legal-btn legal-btn-primary">
                {t('ctaGames')}
              </Link>
              <Link href="/login" className="legal-btn legal-btn-secondary">
                {t('ctaLogin')}
              </Link>
            </div>
          </section>

          <section className="legal-section">
            <h2>{t('bggTitle')}</h2>
            <p>
              {t('bggPrefix')}{' '}
              <a
                href="https://boardgamegeek.com"
                target="_blank"
                rel="noopener noreferrer"
                className="legal-inline-link"
              >
                BoardGameGeek (Powered by BGG)
              </a>
              {t('bggSuffix')}
            </p>
          </section>

          <section className="legal-section">
            <h2>{t('contactTitle')}</h2>
            <p>{t('contactDesc')}</p>
            <div className="legal-callout">
              <p>
                <strong>{t('contactEmailLabel')}</strong>{' '}
                <a href="mailto:homeboardvn@gmail.com" className="legal-inline-link">
                  homeboardvn@gmail.com
                </a>
              </p>
            </div>
          </section>
        </main>

        <footer className="legal-footer">
          <span>© {new Date().getFullYear()} HomeBoard — BGScore</span>
          <div className="legal-footer-links">
            <Link href="/games">{tNav('gamesLibraryCap')}</Link>
            <Link href="/privacy-policy">{tNav('privacy')}</Link>
            <Link href="/terms">{tNav('terms')}</Link>
            <Link href="/login">{tNav('login')}</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
