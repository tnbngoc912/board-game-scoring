import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'
import { SITE_URL } from './seo'

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
}

let cachedLogoDataUri = null
let cachedFallbackHeroDataUri = null
let cachedFontsPromise = null

function readPublicImageAsDataUri(relativePath, mime) {
  try {
    const cleanPath = String(relativePath || '').replace(/^\/+/, '').split('?')[0]
    if (!cleanPath || cleanPath.includes('..')) return null
    const filePath = path.join(process.cwd(), 'public', cleanPath)
    if (!fs.existsSync(filePath)) return null
    const buf = fs.readFileSync(filePath)
    return `data:${mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  }
}

async function fetchImageAsDataUri(url) {
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return null
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3500)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) return null
    const mime = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/gif'].includes(mime)) {
      return null
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.byteLength === 0 || buf.byteLength > 5 * 1024 * 1024) return null
    return `data:${mime === 'image/jpg' ? 'image/jpeg' : mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

async function getLogoDataUri() {
  if (!cachedLogoDataUri) {
    cachedLogoDataUri =
      readPublicImageAsDataUri('logo.png', 'image/png') ||
      (await fetchImageAsDataUri(`${SITE_URL}/logo.png`))
  }
  return cachedLogoDataUri
}

async function getFallbackHeroDataUri() {
  if (!cachedFallbackHeroDataUri) {
    cachedFallbackHeroDataUri =
      readPublicImageAsDataUri('images/hero-tabletop.jpg', 'image/jpeg') ||
      (await fetchImageAsDataUri(`${SITE_URL}/images/hero-tabletop.jpg`))
  }
  return cachedFallbackHeroDataUri
}

async function fetchGoogleFontTtf(family, weight) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`
    const cssRes = await fetch(cssUrl, {
      signal: controller.signal,
      headers: {
        // Legacy UA forces Google Fonts to serve .ttf (supported by Satori) instead of .woff2
        'User-Agent': 'Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.1; Trident/6.0)',
      },
    })
    if (!cssRes.ok) return null
    const css = await cssRes.text()
    const match = css.match(/src:\s*url\(([^)]+\.ttf)\)/i) || css.match(/src:\s*url\(([^)]+)\)/i)
    if (!match?.[1]) return null

    const fontRes = await fetch(match[1], { signal: controller.signal })
    if (!fontRes.ok) return null
    return await fontRes.arrayBuffer()
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

async function loadFonts() {
  if (!cachedFontsPromise) {
    cachedFontsPromise = (async () => {
      const [regular, bold] = await Promise.all([
        fetchGoogleFontTtf('Be Vietnam Pro', 500),
        fetchGoogleFontTtf('Be Vietnam Pro', 700),
      ])
      const fonts = []
      if (regular) {
        fonts.push({ name: 'Be Vietnam Pro', data: regular, weight: 500, style: 'normal' })
      }
      if (bold) {
        fonts.push({ name: 'Be Vietnam Pro', data: bold, weight: 700, style: 'normal' })
      }
      return fonts
    })()
  }
  const fonts = await cachedFontsPromise
  if (!fonts.length) {
    cachedFontsPromise = null
  }
  return fonts
}

async function resolveRightImageDataUri(url) {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  if (!trimmed || trimmed.startsWith('/og-image.png')) return null

  // Support local public images (e.g. /images/...) with CDN fallback on Vercel Serverless
  if (trimmed.startsWith('/')) {
    const lower = trimmed.split('?')[0].toLowerCase()
    const mime = lower.endsWith('.png')
      ? 'image/png'
      : lower.endsWith('.jpg') || lower.endsWith('.jpeg')
        ? 'image/jpeg'
        : null
    const localDataUri = mime ? readPublicImageAsDataUri(trimmed, mime) : null
    if (localDataUri) return localDataUri
    return fetchImageAsDataUri(`${SITE_URL}${trimmed}`)
  }

  return fetchImageAsDataUri(trimmed)
}

function getTitleFontSize(text) {
  const len = String(text || '').length
  if (len <= 14) return 60
  if (len <= 24) return 48
  if (len <= 36) return 40
  return 34
}

export async function renderHomeBoardOgImage({
  title,
  subtitle,
  urlPath = 'homeboard.fun',
  badgeText = 'BGScore · Thư viện Board Game',
  rightImageUrl = '',
}) {
  const [fonts, logoSrc, customRightSrc] = await Promise.all([
    loadFonts(),
    getLogoDataUri(),
    resolveRightImageDataUri(rightImageUrl),
  ])

  const displayTitle = String(title || 'HomeBoard').trim()
  const displaySubtitle = String(subtitle || 'Tính điểm Board Game & Quản lý hội nhóm').trim()
  const displayUrl =
    String(urlPath).length > 42 ? `${String(urlPath).slice(0, 39)}...` : String(urlPath)

  const rightSrc = customRightSrc || (await getFallbackHeroDataUri())

  const titleFontSize = getTitleFontSize(displayTitle)
  const fontFamily = fonts.length > 0 ? '"Be Vietnam Pro", sans-serif' : 'sans-serif'

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          position: 'relative',
          backgroundColor: '#F7F3EC',
          fontFamily,
          overflow: 'hidden',
        }}
      >
        {/* Right half: Uploaded photo or game artwork */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '660px',
            height: '630px',
            display: 'flex',
            backgroundColor: '#EFE9DF',
          }}
        >
          {rightSrc ? (
            <img
              src={rightSrc}
              alt={displayTitle}
              style={{
                width: '660px',
                height: '630px',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          ) : null}
          {/* Seamless cream parchment fade */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '320px',
              height: '630px',
              display: 'flex',
              backgroundImage:
                'linear-gradient(90deg, #F7F3EC 0%, rgba(247,243,236,0.96) 24%, rgba(247,243,236,0.68) 54%, rgba(247,243,236,0) 100%)',
            }}
          />
        </div>

        {/* Left half: Editorial brand & page info */}
        <div
          style={{
            position: 'relative',
            width: '640px',
            height: '630px',
            padding: '56px 36px 50px 64px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Top: Original square brown logo + HomeBoard label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt="HomeBoard"
                width={96}
                height={96}
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '12px',
                  objectFit: 'cover',
                }}
              />
            ) : null}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#241C16',
                  letterSpacing: '-0.02em',
                }}
              >
                HomeBoard
              </span>
              <span
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  color: '#8B633F',
                }}
              >
                {badgeText}
              </span>
            </div>
          </div>

          {/* Middle: Headline + terracotta accent bar + subtitle */}
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '540px' }}>
            <div
              style={{
                fontSize: `${titleFontSize}px`,
                fontWeight: 700,
                color: '#241C16',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                display: 'flex',
              }}
            >
              {displayTitle}
            </div>
            <div
              style={{
                width: '64px',
                height: '5px',
                backgroundColor: '#C84B16',
                marginTop: '22px',
                marginBottom: '20px',
                borderRadius: '3px',
                display: 'flex',
              }}
            />
            <div
              style={{
                fontSize: '23px',
                fontWeight: 500,
                color: '#625448',
                lineHeight: 1.35,
                display: 'flex',
              }}
            >
              {displaySubtitle}
            </div>
          </div>

          {/* Bottom: Domain URL */}
          <div
            style={{
              fontSize: '21px',
              fontWeight: 500,
              color: '#8B633F',
              display: 'flex',
            }}
          >
            {displayUrl}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      ...(fonts.length > 0 ? { fonts } : {}),
    }
  )
}
