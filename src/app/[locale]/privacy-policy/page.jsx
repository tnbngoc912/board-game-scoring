import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '../../../i18n/navigation'
import Image from 'next/image'
import '../../../styles/features/public-legal.css'
import { buildLocaleAlternates } from '../../../lib/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo.privacy' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates('/privacy-policy', locale),
  }
}

export default async function PrivacyPolicyPage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'public.privacy' })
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
            <Link href="/about" className="legal-nav-link">
              {tNav('about')}
            </Link>
            <Link href="/privacy-policy" className="legal-nav-link active">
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
            <p className="legal-subtitle">{t('subtitle')}</p>
            <p className="legal-updated">{t('updated')}</p>
          </div>

          <section className="legal-section">
            <h2>{t('s1Title')}</h2>
            <p>{t('s1Intro')}</p>
            <ul className="legal-list">
              <li>
                <strong>{t('s1Li1Label')}</strong> {t('s1Li1Body')}
              </li>
              <li>
                <strong>{t('s1Li2Label')}</strong> {t('s1Li2Body')}
              </li>
              <li>
                <strong>{t('s1Li3Label')}</strong> {t('s1Li3Body')}
              </li>
            </ul>
            <p>{t('s1Outro')}</p>
          </section>

          <section className="legal-section">
            <h2>{t('s2Title')}</h2>
            <p>
              {t('s2IntroPrefix')} <strong>Google AdSense</strong>{t('s2IntroSuffix') ? ` ${t('s2IntroSuffix')}` : ''}
            </p>
            <ul className="legal-list">
              <li>
                {t('s2Li1Prefix')} <strong>Google</strong>{t('s2Li1Suffix')}
              </li>
              <li>{t('s2Li2')}</li>
              <li>
                {t('s2Li3Prefix')}{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  {t('s2Li3Link')}
                </a>
                .
              </li>
            </ul>

            <div className="legal-callout">
              <p>
                <strong>{t('s2CalloutLabel')}</strong> {t('s2CalloutPrefix')}{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  {t('s2CalloutGoogleLink')}
                </a>
                {t('s2CalloutMiddle')}{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  www.aboutads.info/choices
                </a>
                .
              </p>
            </div>
          </section>

          <section className="legal-section">
            <h2>{t('s3Title')}</h2>
            <p>{t('s3Intro')}</p>
            <ul className="legal-list">
              <li>{t('s3Li1')}</li>
              <li>{t('s3Li2')}</li>
              <li>{t('s3Li3')}</li>
            </ul>
            <p>
              {t('s3OutroPrefix')} <strong>{t('s3OutroStrong')}</strong> {t('s3OutroSuffix')}
            </p>
          </section>

          <section className="legal-section">
            <h2>{t('s4Title')}</h2>
            <p>{t('s4Intro')}</p>
            <ul className="legal-list">
              <li>{t('s4Li1')}</li>
              <li>{t('s4Li2')}</li>
              <li>{t('s4Li3')}</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>{t('s5Title')}</h2>
            <p>{t('s5P1')}</p>
            <p>
              {t('s5P2Prefix')}{' '}
              <a href="mailto:homeboardvn@gmail.com" className="legal-inline-link">
                homeboardvn@gmail.com
              </a>
              .
            </p>
          </section>
        </main>

        <footer className="legal-footer">
          <span>© {new Date().getFullYear()} HomeBoard — BGScore</span>
          <div className="legal-footer-links">
            <Link href="/games">{tNav('gamesLibraryCap')}</Link>
            <Link href="/about">{tNav('about')}</Link>
            <Link href="/terms">{tNav('terms')}</Link>
            <Link href="/login">{tNav('login')}</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
