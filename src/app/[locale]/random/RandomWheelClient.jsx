'use client'

import { Link } from '../../../i18n/navigation'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import {
  Ban,
  Check,
  Clock,
  Dices,
  ExternalLink,
  Filter,
  Globe,
  Library,
  LogIn,
  Play,
  Plus,
  RotateCw,
  Search,
  Shuffle,
  Users,
  X,
} from 'lucide-react'
import '../../../styles/features/random-wheel.css'

const AUTH_TOKEN_KEY = 'scorekeeper_auth_token'
const ACTIVE_GROUP_KEY = 'active_group_id'
const TWO_PI = Math.PI * 2
const POINTER_ANGLE = -Math.PI / 2

const WHEEL_PALETTE = [
  { bg: '#93653F', text: '#FFFFFF' },
  { bg: '#F2BC95', text: '#38322E' },
  { bg: '#5B7A53', text: '#FFFFFF' },
  { bg: '#E3A43B', text: '#38322E' },
  { bg: '#B85D43', text: '#FFFFFF' },
  { bg: '#EDE0CF', text: '#38322E' },
  { bg: '#73533C', text: '#FFFFFF' },
  { bg: '#CC854E', text: '#FFFFFF' },
  { bg: '#4E6E63', text: '#FFFFFF' },
  { bg: '#D9A760', text: '#38322E' },
]

const CONFETTI_PIECES = [
  { left: '8%', delay: '0s', drift: '-18px', rot: '310deg', color: '#F1A625' },
  { left: '16%', delay: '0.08s', drift: '22px', rot: '420deg', color: '#93653F' },
  { left: '24%', delay: '0.04s', drift: '-12px', rot: '280deg', color: '#50B46C' },
  { left: '32%', delay: '0.14s', drift: '16px', rot: '390deg', color: '#E8A97B' },
  { left: '40%', delay: '0.02s', drift: '-24px', rot: '350deg', color: '#BB6250' },
  { left: '48%', delay: '0.1s', drift: '14px', rot: '460deg', color: '#F1A625' },
  { left: '56%', delay: '0.06s', drift: '-20px', rot: '300deg', color: '#5B7A53' },
  { left: '64%', delay: '0.16s', drift: '26px', rot: '410deg', color: '#CC854E' },
  { left: '72%', delay: '0.05s', drift: '-14px', rot: '340deg', color: '#F1A625' },
  { left: '80%', delay: '0.12s', drift: '18px', rot: '380deg', color: '#93653F' },
  { left: '88%', delay: '0.03s', drift: '-22px', rot: '320deg', color: '#50B46C' },
  { left: '94%', delay: '0.15s', drift: '10px', rot: '440deg', color: '#BB6250' },
]

function getGameInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return 'BG'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return `${words[0][0]}${words[1][0]}`.toUpperCase()
}

export function unwrapGamesArray(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data?.results)) return payload.data.results
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.items)) return payload.items
  if (Array.isArray(payload?.board_games)) return payload.board_games
  if (Array.isArray(payload?.boardGames)) return payload.boardGames
  return []
}

export function normalizeGameItem(raw, index) {
  const name = String(raw?.name || '').trim()
  const slug = typeof raw?.slug === 'string' && raw.slug.trim() ? raw.slug.trim() : ''
  const id = String(raw?._id || raw?.id || slug || `game-${index}`)
  const minPlayers = Number(raw?.min_players ?? raw?.minPlayers ?? 0) || null
  const maxPlayers = Number(raw?.max_players ?? raw?.maxPlayers ?? 0) || null
  const minPlayTime = Number(raw?.min_play_time ?? raw?.minPlayTime ?? 0) || null
  const maxPlayTime = Number(raw?.max_play_time ?? raw?.maxPlayTime ?? 0) || null

  return {
    id,
    name,
    slug,
    thumbnailUrl: raw?.thumbnail_url || raw?.thumbnailUrl || '',
    minPlayers,
    maxPlayers,
    minPlayTime,
    maxPlayTime,
    isCustom: false,
  }
}

export function normalizeInitialGames(initialGames = []) {
  if (!Array.isArray(initialGames)) return []
  return initialGames.map(normalizeGameItem).filter((game) => game.name)
}

function matchesPlayerFilter(game, filterId) {
  if (filterId === 'all' || game.isCustom) return true
  const min = game.minPlayers
  const max = game.maxPlayers
  if (!min && !max) return true

  if (filterId === '6+') {
    return (max || 99) >= 6
  }

  const target = Number(filterId)
  if (!Number.isFinite(target)) return true
  return (min || 1) <= target && (max || 99) >= target
}

function truncateLabel(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text
  let trimmed = text
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1)
  }
  return `${trimmed}…`
}

// Smooth deceleration easing matching cubic-bezier(0.12, 0.8, 0.18, 1) feel
function easeOutQuartic(t) {
  return 1 - Math.pow(1 - t, 3.6)
}

export function RandomWheelClient({ faqs = [], initialGames = [] }) {
  const locale = useLocale()
  const t = useTranslations('random')
  const tCommon = useTranslations('common')
  const normalizedInitialGames = useMemo(
    () => normalizeInitialGames(initialGames),
    [initialGames]
  )

  const playerFilters = useMemo(
    () => [
      { id: 'all', label: t('filterAll') },
      { id: '2', label: t('filter2') },
      { id: '3', label: t('filter3') },
      { id: '4', label: t('filter4') },
      { id: '5', label: t('filter5') },
      { id: '6+', label: t('filter6Plus') },
    ],
    [t]
  )

  const formatPlayersLocalized = useCallback(
    (min, max) => {
      if (!min && !max) return t('flexiblePlayers')
      if (min && max && min !== max) return tCommon('units.playersRange', { min, max })
      return tCommon('units.players', { count: min || max })
    },
    [t, tCommon]
  )

  const formatPlayersShortLocalized = useCallback(
    (min, max) => {
      if (!min && !max) return ''
      if (min && max && min !== max) return tCommon('units.playersRange', { min, max })
      return tCommon('units.players', { count: min || max })
    },
    [tCommon]
  )

  const formatPlayTimeLocalized = useCallback(
    (min, max) => {
      if (!min && !max) return t('flexiblePlayTime')
      if (min && max && min !== max) return tCommon('units.minutesRange', { min, max })
      return tCommon('units.minutes', { count: min || max })
    },
    [t, tCommon]
  )

  const [authContext, setAuthContext] = useState({
    checked: false,
    token: null,
    groupId: null,
  })
  const [source, setSource] = useState('public')
  const [sourceNote, setSourceNote] = useState('')
  const [apiGames, setApiGames] = useState(normalizedInitialGames)
  const [customGames, setCustomGames] = useState([])
  const [customInput, setCustomInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSelectedOnly, setShowSelectedOnly] = useState(false)
  const [playerFilter, setPlayerFilter] = useState('all')
  const [excludedIds, setExcludedIds] = useState(() => new Set())
  const [loading, setLoading] = useState(normalizedInitialGames.length === 0)
  const [errorMessage, setErrorMessage] = useState('')

  const [isSpinning, setIsSpinning] = useState(false)
  const [winner, setWinner] = useState(null)
  const [confettiKey, setConfettiKey] = useState(0)

  const canvasRef = useRef(null)
  const stageRef = useRef(null)
  const rotationRef = useRef(0)
  const animFrameRef = useRef(null)
  const [canvasSize, setCanvasSize] = useState(340)

  const hasGroupAccess = Boolean(authContext.token && authContext.groupId)

  // Detect auth & active group from localStorage on client mount
  useEffect(() => {
    try {
      const token = window.localStorage.getItem(AUTH_TOKEN_KEY)
      const groupId = window.localStorage.getItem(ACTIVE_GROUP_KEY)
      const canUseGroup = Boolean(token && groupId)
      setAuthContext({ checked: true, token: token || null, groupId: groupId || null })
      setSource(canUseGroup ? 'group' : 'public')
    } catch {
      setAuthContext({ checked: true, token: null, groupId: null })
      setSource('public')
    }
  }, [])

  // Fetch games based on active source
  useEffect(() => {
    if (!authContext.checked) return

    const controller = new AbortController()

    async function fetchPublicGames() {
      const langParam = locale === 'en' ? '&lang=en' : ''
      const res = await fetch(`/api/v1/public/games?limit=50${langParam}`, {
        signal: controller.signal,
        headers: { 'Accept-Language': locale },
      })
      if (!res.ok) {
        throw new Error(t('publicLoadError'))
      }
      const payload = await res.json()
      return unwrapGamesArray(payload)
        .map(normalizeGameItem)
        .filter((game) => game.name)
    }

    async function loadGames() {
      const hasInitialPublicGames = normalizedInitialGames.length > 0
      const isGroupRequest = source === 'group' && Boolean(authContext.token && authContext.groupId)

      if (isGroupRequest || !hasInitialPublicGames) {
        setLoading(true)
      }
      setErrorMessage('')
      setSourceNote('')

      try {
        if (isGroupRequest) {
          try {
            const res = await fetch(
              `/api/v1/groups/${encodeURIComponent(authContext.groupId)}/board-games`,
              {
                headers: {
                  Authorization: `Bearer ${authContext.token}`,
                  'Accept-Language': locale,
                },
                signal: controller.signal,
              }
            )

            if (res.ok) {
              const payload = await res.json()
              const groupList = unwrapGamesArray(payload)
                .map(normalizeGameItem)
                .filter((game) => game.name)

              if (groupList.length > 0) {
                setApiGames(groupList)
                setExcludedIds(new Set())
                return
              }
            }

            // Fallback to public games if group shelf is empty or request failed
            try {
              const publicList = await fetchPublicGames()
              setApiGames(publicList.length > 0 ? publicList : normalizedInitialGames)
            } catch (publicErr) {
              if (publicErr?.name === 'AbortError') return
              if (!hasInitialPublicGames) throw publicErr
              setApiGames(normalizedInitialGames)
            }
            setExcludedIds(new Set())
            setSource('public')
            setSourceNote(t('sourceNoteEmpty'))
            return
          } catch (groupErr) {
            if (groupErr?.name === 'AbortError') return
            try {
              const publicList = await fetchPublicGames()
              setApiGames(publicList.length > 0 ? publicList : normalizedInitialGames)
            } catch (publicErr) {
              if (publicErr?.name === 'AbortError') return
              if (!hasInitialPublicGames) throw publicErr
              setApiGames(normalizedInitialGames)
            }
            setExcludedIds(new Set())
            setSource('public')
            setSourceNote(t('sourceNoteError'))
            return
          }
        }

        const publicList = await fetchPublicGames()
        if (publicList.length > 0) {
          setApiGames(publicList)
        } else if (hasInitialPublicGames) {
          setApiGames(normalizedInitialGames)
        } else {
          setApiGames([])
        }
        if (!hasInitialPublicGames) {
          setExcludedIds(new Set())
        }
      } catch (err) {
        if (err?.name === 'AbortError') return
        if (hasInitialPublicGames) {
          setApiGames(normalizedInitialGames)
          return
        }
        setApiGames([])
        setErrorMessage(t('publicLoadError'))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadGames()
    return () => controller.abort()
  }, [authContext.checked, authContext.token, authContext.groupId, source, normalizedInitialGames, locale, t])

  // Track responsive canvas stage width
  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return

    const updateSize = () => {
      const width = Math.round(stageEl.getBoundingClientRect().width)
      if (width > 0) {
        setCanvasSize(width)
      }
    }

    updateSize()

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize)
      observer.observe(stageEl)
      return () => observer.disconnect()
    }

    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
      }
    }
  }, [])

  const allGames = useMemo(() => [...customGames, ...apiGames], [customGames, apiGames])

  const filteredGames = useMemo(
    () => allGames.filter((game) => matchesPlayerFilter(game, playerFilter)),
    [allGames, playerFilter]
  )

  const activeGames = useMemo(
    () => filteredGames.filter((game) => !excludedIds.has(game.id)),
    [filteredGames, excludedIds]
  )

  const visibleGames = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase()
    return filteredGames.filter((game) => {
      if (showSelectedOnly && excludedIds.has(game.id)) return false
      if (normalized && !game.name.toLowerCase().includes(normalized)) return false
      return true
    })
  }, [filteredGames, showSelectedOnly, excludedIds, searchQuery])

  const drawWheel = useCallback(
    (gamesToDraw, currentRotation) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
      const size = Math.max(220, canvasSize)
      if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
        canvas.width = Math.round(size * dpr)
        canvas.height = Math.round(size * dpr)
      }

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, size, size)

      const center = size / 2
      const radius = center - 4

      if (!gamesToDraw || gamesToDraw.length === 0) {
        // Empty wheel placeholder
        ctx.beginPath()
        ctx.arc(center, center, radius, 0, TWO_PI)
        ctx.fillStyle = '#F7F3EC'
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = 'rgba(36, 28, 22, 0.14)'
        ctx.stroke()

        ctx.fillStyle = '#665B52'
        ctx.font = '500 15px Barlow, Arial, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(t('emptyWheelCanvas'), center, center)
        ctx.restore()
        return
      }

      const count = gamesToDraw.length
      const sliceAngle = TWO_PI / count

      gamesToDraw.forEach((game, index) => {
        const startAngle = currentRotation + index * sliceAngle
        const endAngle = startAngle + sliceAngle
        const paletteItem = WHEEL_PALETTE[index % WHEEL_PALETTE.length]

        ctx.beginPath()
        ctx.moveTo(center, center)
        ctx.arc(center, center, radius, startAngle, endAngle)
        ctx.closePath()
        ctx.fillStyle = paletteItem.bg
        ctx.fill()

        ctx.lineWidth = count > 18 ? 1 : 1.5
        ctx.strokeStyle = '#FFFDF9'
        ctx.stroke()

        // Slice label
        ctx.save()
        ctx.translate(center, center)
        ctx.rotate(startAngle + sliceAngle / 2)
        ctx.fillStyle = paletteItem.text
        const fontSize = count > 20 ? 10 : count > 12 ? 12 : 14
        ctx.font = `600 ${fontSize}px Barlow, Arial, sans-serif`
        ctx.textAlign = 'right'
        ctx.textBaseline = 'middle'

        const maxTextWidth = radius * 0.64
        const displayName = truncateLabel(ctx, game.name, maxTextWidth)
        ctx.fillText(displayName, radius - 14, 0)
        ctx.restore()
      })

      // Outer rim
      ctx.beginPath()
      ctx.arc(center, center, radius, 0, TWO_PI)
      ctx.lineWidth = 3
      ctx.strokeStyle = '#5C3D24'
      ctx.stroke()

      // Center hub
      const hubRadius = Math.max(20, size * 0.075)
      ctx.beginPath()
      ctx.arc(center, center, hubRadius, 0, TWO_PI)
      ctx.fillStyle = '#FFFDF9'
      ctx.fill()
      ctx.lineWidth = 2.5
      ctx.strokeStyle = '#7F5635'
      ctx.stroke()

      ctx.fillStyle = '#241C16'
      ctx.font = `600 ${Math.round(hubRadius * 0.6)}px Barlow, Arial, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('BG', center, center + 0.5)

      ctx.restore()
    },
    [canvasSize, t]
  )

  // Redraw wheel whenever active games or canvas size changes (when idle)
  useEffect(() => {
    if (!isSpinning) {
      drawWheel(activeGames, rotationRef.current)
    }
  }, [activeGames, canvasSize, drawWheel, isSpinning])

  const startSpin = useCallback(
    (gamesList) => {
      if (isSpinning || !gamesList || gamesList.length === 0) return

      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
      }

      const count = gamesList.length
      const sliceAngle = TWO_PI / count
      const targetIndex = Math.floor(Math.random() * count)
      const sliceOffset = 0.2 + Math.random() * 0.6

      const startRotation = rotationRef.current
      const desiredMod =
        (((POINTER_ANGLE - (targetIndex + sliceOffset) * sliceAngle) % TWO_PI) + TWO_PI) % TWO_PI
      const currentMod = ((startRotation % TWO_PI) + TWO_PI) % TWO_PI
      const deltaMod = ((desiredMod - currentMod) + TWO_PI) % TWO_PI

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const extraTurns = prefersReducedMotion ? 1 : 5 + Math.floor(Math.random() * 3)
      const totalDelta = extraTurns * TWO_PI + deltaMod
      const duration = prefersReducedMotion ? 320 : 4000

      setIsSpinning(true)
      setWinner(null)

      const startTime = performance.now()

      const step = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / duration)
        const eased = easeOutQuartic(progress)
        const currentRotation = startRotation + totalDelta * eased

        rotationRef.current = currentRotation
        drawWheel(gamesList, currentRotation)

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(step)
        } else {
          animFrameRef.current = null
          rotationRef.current = startRotation + totalDelta
          drawWheel(gamesList, rotationRef.current)
          setIsSpinning(false)
          setWinner(gamesList[targetIndex])
          setConfettiKey((k) => k + 1)
        }
      }

      animFrameRef.current = requestAnimationFrame(step)
    },
    [drawWheel, isSpinning]
  )

  function handleToggleGame(gameId) {
    if (isSpinning) return
    setExcludedIds((prev) => {
      const next = new Set(prev)
      if (next.has(gameId)) {
        next.delete(gameId)
      } else {
        next.add(gameId)
      }
      return next
    })
  }

  function handleSelectAll() {
    if (isSpinning) return
    setExcludedIds((prev) => {
      const next = new Set(prev)
      filteredGames.forEach((game) => next.delete(game.id))
      return next
    })
  }

  function handleDeselectAll() {
    if (isSpinning) return
    setExcludedIds((prev) => {
      const next = new Set(prev)
      filteredGames.forEach((game) => next.add(game.id))
      return next
    })
  }

  function handlePickRandomFive() {
    if (isSpinning || filteredGames.length === 0) return
    const pool = [...filteredGames]
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    const pickedIds = new Set(pool.slice(0, Math.min(5, pool.length)).map((game) => game.id))
    setExcludedIds((prev) => {
      const next = new Set(prev)
      filteredGames.forEach((game) => {
        if (pickedIds.has(game.id)) {
          next.delete(game.id)
        } else {
          next.add(game.id)
        }
      })
      return next
    })
    setSearchQuery('')
  }

  function handleAddCustomGame(event) {
    event.preventDefault()
    const trimmed = customInput.trim()
    if (!trimmed) return

    const exists = allGames.some(
      (game) => game.name.toLowerCase() === trimmed.toLowerCase()
    )
    if (exists) {
      setCustomInput('')
      return
    }

    const newGame = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      slug: '',
      thumbnailUrl: '',
      minPlayers: null,
      maxPlayers: null,
      minPlayTime: null,
      maxPlayTime: null,
      isCustom: true,
    }

    setCustomGames((prev) => [newGame, ...prev])
    setCustomInput('')
  }

  function handleRemoveCustomGame(gameId) {
    if (isSpinning) return
    setCustomGames((prev) => prev.filter((game) => game.id !== gameId))
    setExcludedIds((prev) => {
      const next = new Set(prev)
      next.delete(gameId)
      return next
    })
    if (winner?.id === gameId) {
      setWinner(null)
    }
  }

  function handleExcludeWinnerAndSpin() {
    if (!winner || isSpinning) return
    const nextExcluded = new Set(excludedIds)
    nextExcluded.add(winner.id)
    setExcludedIds(nextExcluded)

    const remaining = activeGames.filter((game) => game.id !== winner.id)
    if (remaining.length > 0) {
      startSpin(remaining)
    } else {
      setWinner(null)
    }
  }

  function handleSwitchSource(nextSource) {
    if (isSpinning || nextSource === source) return
    setWinner(null)
    setSource(nextSource)
  }

  const canSpin = !isSpinning && activeGames.length > 0
  const remainingAfterWinner = winner
    ? activeGames.filter((game) => game.id !== winner.id).length
    : 0

  return (
    <div className="random-page">
      <header className="random-header">
        <div className="random-header-inner">
          <Link href="/" className="random-brand" aria-label={t('brandAria')}>
            <Image
              src="/logo.png"
              alt="HomeBoard"
              width={34}
              height={34}
              unoptimized
              priority
              className="random-brand-logo"
            />
            <span>HomeBoard</span>
          </Link>

          <nav className="random-header-actions" aria-label={t('navAria')}>
            <Link href="/games" className="random-nav-link">
              {t('navCatalog')}
            </Link>
            <Link href="/guides" className="random-nav-link">
              {t('navGuides')}
            </Link>
            <Link href="/about" className="random-nav-link">
              {t('navAbout')}
            </Link>
            <Link href={hasGroupAccess ? '/' : '/login'} className="random-login-btn">
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{hasGroupAccess ? t('openApp') : t('login')}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="random-container">
        <section className="random-hero">
          <p className="random-badge">{t('badge')}</p>
          <h1 className="random-title">{t('title')}</h1>
          <p className="random-subtitle">
            {t('subtitle')}
          </p>
        </section>

        <div className="random-layout">
          <section className="random-wheel-card" aria-label={t('wheelSectionAria')}>
            {winner && confettiKey > 0 ? (
              <div key={confettiKey} className="random-confetti-layer" aria-hidden="true">
                {CONFETTI_PIECES.map((piece, idx) => (
                  <span
                    key={idx}
                    className="random-confetti-piece"
                    style={{
                      left: piece.left,
                      animationDelay: piece.delay,
                      backgroundColor: piece.color,
                      '--drift': piece.drift,
                      '--rot': piece.rot,
                    }}
                  />
                ))}
              </div>
            ) : null}

            <div ref={stageRef} className="random-wheel-stage">
              <div className="random-wheel-pointer" aria-hidden="true" />
              <canvas
                ref={canvasRef}
                className="random-wheel-canvas"
                aria-label={t('wheelCanvasAria')}
                role="img"
              />
            </div>

            <div className="random-spin-actions">
              <button
                type="button"
                className="random-spin-btn"
                disabled={!canSpin}
                onClick={() => startSpin(activeGames)}
              >
                <Dices size={18} strokeWidth={1.75} aria-hidden="true" />
                <span>{isSpinning ? t('spinning') : t('spinNow')}</span>
              </button>

              <p className="random-wheel-hint">
                {activeGames.length > 0
                  ? t('wheelCountHint', { count: activeGames.length })
                  : t('wheelEmptyHint')}
              </p>
            </div>

            {winner ? (
              <div className="random-result-card" role="status" aria-live="polite">
                <div className="random-result-label">
                  <span className="random-result-dot" aria-hidden="true" />
                  <span>{t('resultLabel')}</span>
                </div>

                <div className="random-result-body">
                  <div className="random-result-thumb">
                    {winner.thumbnailUrl ? (
                      <img
                        src={winner.thumbnailUrl}
                        alt={winner.name}
                        width={72}
                        height={72}
                      />
                    ) : (
                      <span aria-hidden="true">{getGameInitials(winner.name)}</span>
                    )}
                  </div>

                  <div className="random-result-info">
                    <h2 className="random-result-name">{winner.name}</h2>
                    <div className="random-result-meta">
                      <span className="random-result-meta-item">
                        <Users size={16} strokeWidth={1.5} aria-hidden="true" />
                        {formatPlayersLocalized(winner.minPlayers, winner.maxPlayers)}
                      </span>
                      <span className="random-result-meta-item">
                        <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                        {formatPlayTimeLocalized(winner.minPlayTime, winner.maxPlayTime)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="random-result-actions">
                  <button
                    type="button"
                    className="random-btn-primary"
                    disabled={isSpinning || activeGames.length === 0}
                    onClick={() => startSpin(activeGames)}
                  >
                    <RotateCw size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('spinAgain')}</span>
                  </button>

                  <button
                    type="button"
                    className="random-btn-secondary"
                    disabled={isSpinning || remainingAfterWinner === 0}
                    onClick={handleExcludeWinnerAndSpin}
                  >
                    <Ban size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('excludeAndSpin')}</span>
                  </button>

                  {winner.slug ? (
                    <Link
                      href={`/games/${encodeURIComponent(winner.slug)}`}
                      className="random-btn-outline"
                    >
                      <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>{t('viewDetails')}</span>
                    </Link>
                  ) : (
                    <Link
                      href={hasGroupAccess ? '/' : '/login'}
                      className="random-btn-outline"
                    >
                      <Play size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>{t('scoreNow')}</span>
                    </Link>
                  )}
                </div>
              </div>
            ) : null}
          </section>

          <section className="random-controls-card" aria-label={t('controlsAria')}>
            {hasGroupAccess ? (
              <div>
                <p className="random-section-label">{t('sourceLabel')}</p>
                <div className="random-source-tabs" role="tablist" aria-label={t('sourceTabAria')}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={source === 'group'}
                    className={`random-source-tab ${source === 'group' ? 'is-active' : ''}`}
                    onClick={() => handleSwitchSource('group')}
                  >
                    <Library size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('sourceGroup')}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={source === 'public'}
                    className={`random-source-tab ${source === 'public' ? 'is-active' : ''}`}
                    onClick={() => handleSwitchSource('public')}
                  >
                    <Globe size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('sourcePublic')}</span>
                  </button>
                </div>
                {sourceNote ? <p className="random-source-note">{sourceNote}</p> : null}
              </div>
            ) : null}

            <div>
              <p className="random-section-label">{t('playerFilterLabel')}</p>
              <div className="random-filter-chips" role="group" aria-label={t('playerFilterAria')}>
                {playerFilters.map((filter) => {
                  const isActive = playerFilter === filter.id
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`random-chip ${isActive ? 'is-active' : ''}`}
                      onClick={() => setPlayerFilter(filter.id)}
                    >
                      {filter.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="random-section-label">{t('customLabel')}</p>
              <form className="random-custom-form" onSubmit={handleAddCustomGame}>
                <input
                  type="text"
                  className="random-custom-input"
                  placeholder={t('customPlaceholder')}
                  value={customInput}
                  onChange={(event) => setCustomInput(event.target.value)}
                  aria-label={t('customAria')}
                  maxLength={60}
                />
                <button
                  type="submit"
                  className="random-custom-add-btn"
                  disabled={!customInput.trim()}
                >
                  <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{t('customAdd')}</span>
                </button>
              </form>
            </div>

            <div>
              <div className="random-list-toolbar">
                <span className="random-list-count">
                  {t('selectedCountPrefix')} <strong>{activeGames.length}</strong> / {filteredGames.length} {t('selectedCountSuffix')}
                </span>
                <div className="random-list-bulk">
                  <button
                    type="button"
                    className="random-text-btn"
                    disabled={isSpinning || filteredGames.length === 0 || activeGames.length === filteredGames.length}
                    onClick={handleSelectAll}
                  >
                    {t('selectAll')}
                  </button>
                  <button
                    type="button"
                    className="random-text-btn"
                    disabled={isSpinning || activeGames.length === 0}
                    onClick={handleDeselectAll}
                  >
                    {t('deselectAll')}
                  </button>
                </div>
              </div>

              <div className="random-picker-tools">
                <div className="random-search-wrap">
                  <Search size={16} strokeWidth={1.5} className="random-search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    className="random-search-input"
                    placeholder={t('searchPlaceholder')}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    aria-label={t('searchAria')}
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      className="random-search-clear"
                      aria-label={t('searchClearAria')}
                      onClick={() => setSearchQuery('')}
                    >
                      <X size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                <div className="random-quick-actions">
                  <button
                    type="button"
                    aria-pressed={showSelectedOnly}
                    className={`random-quick-btn ${showSelectedOnly ? 'is-active' : ''}`}
                    disabled={isSpinning || filteredGames.length === 0}
                    onClick={() => setShowSelectedOnly((prev) => !prev)}
                  >
                    <Filter size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('selectedOnly')}</span>
                  </button>
                  <button
                    type="button"
                    className="random-quick-btn"
                    disabled={isSpinning || filteredGames.length === 0}
                    onClick={handlePickRandomFive}
                  >
                    <Shuffle size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('pickRandomFive')}</span>
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="random-status-box">
                  <p>{t('loadingList')}</p>
                </div>
              ) : filteredGames.length === 0 ? (
                <div className="random-status-box">
                  <p>{errorMessage || t('noMatchingFilter')}</p>
                  {playerFilter !== 'all' ? (
                    <button
                      type="button"
                      className="random-btn-secondary"
                      onClick={() => setPlayerFilter('all')}
                    >
                      {t('showAllPlayers')}
                    </button>
                  ) : null}
                </div>
              ) : visibleGames.length === 0 ? (
                <div className="random-status-box">
                  <p>
                    {showSelectedOnly && activeGames.length === 0
                      ? t('noneSelected')
                      : t('noSearchMatches')}
                  </p>
                  <button
                    type="button"
                    className="random-btn-secondary"
                    onClick={() => {
                      setSearchQuery('')
                      setShowSelectedOnly(false)
                    }}
                  >
                    {t('showAll')}
                  </button>
                </div>
              ) : (
                <div className="random-games-list" role="group" aria-label={t('gamesListAria')}>
                  {visibleGames.map((game) => {
                    const isSelected = !excludedIds.has(game.id)
                    const playersBadge = formatPlayersShortLocalized(game.minPlayers, game.maxPlayers)
                    return (
                      <label
                        key={game.id}
                        className={`random-game-item ${isSelected ? 'is-selected' : ''}`}
                      >
                        <input
                          type="checkbox"
                          className="random-game-checkbox"
                          checked={isSelected}
                          disabled={isSpinning}
                          onChange={() => handleToggleGame(game.id)}
                        />
                        <span className="random-game-thumb" aria-hidden="true">
                          {game.thumbnailUrl ? (
                            <img
                              src={game.thumbnailUrl}
                              alt=""
                              width={32}
                              height={32}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span>{getGameInitials(game.name)}</span>
                          )}
                        </span>
                        <span className="random-game-info">
                          <span className="random-game-item-name" title={game.name}>
                            {game.name}
                          </span>
                          <span className="random-game-item-meta">
                            {game.isCustom ? t('customTag') : playersBadge || t('flexibleTag')}
                          </span>
                        </span>
                        {game.isCustom ? (
                          <button
                            type="button"
                            className="random-game-item-remove"
                            aria-label={t('removeGameAria', { name: game.name })}
                            onClick={(event) => {
                              event.preventDefault()
                              handleRemoveCustomGame(game.id)
                            }}
                          >
                            <X size={14} strokeWidth={1.5} aria-hidden="true" />
                          </button>
                        ) : null}
                        <span className="random-game-check" aria-hidden="true">
                          {isSelected ? <Check size={12} strokeWidth={2.5} /> : null}
                        </span>
                      </label>
                    )
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        {faqs.length > 0 ? (
          <section className="random-faq-section" aria-label={t('faqTitle')}>
            <h2 className="random-faq-title">{t('faqTitle')}</h2>
            <div className="random-faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="random-faq-item">
                  <summary className="random-faq-question">{item.question}</summary>
                  <p className="random-faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="random-footer">
          <div className="random-footer-links">
            <Link href="/games" className="random-footer-link">
              {t('footerCatalog')}
            </Link>
            <Link href="/guides" className="random-footer-link">
              {t('footerGuides')}
            </Link>
            <Link href="/about" className="random-footer-link">
              {t('footerAbout')}
            </Link>
            <Link href="/privacy-policy" className="random-footer-link">
              {t('footerPrivacy')}
            </Link>
            <Link href="/terms" className="random-footer-link">
              {t('footerTerms')}
            </Link>
          </div>
          <p className="random-footer-copy">
            {t('footerCopy')}
          </p>
        </footer>
      </main>
    </div>
  )
}
