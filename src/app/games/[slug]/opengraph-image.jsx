import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'HomeBoard — Bảng điểm & Thông tin Board Game'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

const BACKEND_URL = (process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun').replace(/\/+$/, '')

let cachedLogoDataUri = null
let cachedFallbackHeroDataUri = null
let cachedFontsPromise = null

function readPublicImageAsDataUri(relativePath, mime) {
  try {
    const filePath = path.join(process.cwd(), 'public', relativePath)
    const buf = fs.readFileSync(filePath)
    return `data:${mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  }
}

function getLogoDataUri() {
  if (!cachedLogoDataUri) {
    cachedLogoDataUri = readPublicImageAsDataUri('logo.png', 'image/png')
  }
  return cachedLogoDataUri
}

function getFallbackHeroDataUri() {
  if (!cachedFallbackHeroDataUri) {
    cachedFallbackHeroDataUri = readPublicImageAsDataUri('images/hero-tabletop.jpg', 'image/jpeg')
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

function humanizeSlug(slug = '') {
  return decodeURIComponent(String(slug))
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim()
}

async function fetchGameData(slug) {
  if (!slug) return null
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    })
    if (!res.ok) return null
    const payload = await res.json()
    return payload?.data || null
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

async function fetchSupportedImageDataUri(url) {
  if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) return null
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) return null
    const mime = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/gif'].includes(mime)) {
      return null
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.byteLength === 0 || buf.byteLength > 4 * 1024 * 1024) return null
    return `data:${mime === 'image/jpg' ? 'image/jpeg' : mime};base64,${buf.toString('base64')}`
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

function buildMetaSubtitle(game) {
  const parts = []
  if (game?.min_players || game?.max_players) {
    const min = game.min_players
    const max = game.max_players
    parts.push(min && max && min !== max ? `${min}–${max} người chơi` : `${min || max} người chơi`)
  }
  if (game?.min_play_time || game?.max_play_time) {
    const min = game.min_play_time
    const max = game.max_play_time
    parts.push(min && max && min !== max ? `${min}–${max} phút` : `${min || max} phút`)
  }
  if (parts.length > 0) {
    return `${parts.join(' · ')} · Bảng điểm HomeBoard`
  }
  return 'Bảng điểm & Thông tin Board Game · HomeBoard'
}

function getTitleFontSize(name) {
  const len = String(name || '').length
  if (len <= 14) return 60
  if (len <= 24) return 48
  if (len <= 36) return 40
  return 34
}

export default async function Image({ params }) {
  const { slug } = await params
  const [game, fonts] = await Promise.all([fetchGameData(slug), loadFonts()])

  const displayName = (game?.name || humanizeSlug(slug) || 'Board Game').trim()
  const subtitle = buildMetaSubtitle(game)
  const slugPath = `homeboard.fun/games/${decodeURIComponent(String(slug || ''))}`
  const displayUrl = slugPath.length > 42 ? `${slugPath.slice(0, 39)}...` : slugPath

  const logoSrc = getLogoDataUri()
  const gameThumbSrc =
    (await fetchSupportedImageDataUri(game?.thumbnail_url)) || getFallbackHeroDataUri()

  const titleFontSize = getTitleFontSize(displayName)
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
        {/* Right half: Game cover artwork */}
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
          {gameThumbSrc ? (
            <img
              src={gameThumbSrc}
              alt={displayName}
              style={{
                width: '660px',
                height: '630px',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          ) : null}
          {/* Seamless cream parchment fade matching HomeBoard OG style */}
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

        {/* Left half: Editorial brand & game metadata */}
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
                BGScore · Thư viện Board Game
              </span>
            </div>
          </div>

          {/* Middle: Game title + terracotta bar + quick meta */}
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
              {displayName}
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
              {subtitle}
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
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    }
  )
}
