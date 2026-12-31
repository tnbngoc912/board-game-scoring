'use client'

import { useRouter } from '../i18n/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Crown, Gamepad2 } from 'lucide-react'
import { Icon } from '../components/ui/Icon'
import { ProtectedScreen } from '../components/auth/ProtectedScreen'
import { BottomNav } from '../components/navigation/BottomNav'
import { useAuthStore } from '../store/authStore'
import { Header } from '../components/Header'
import { PullToRefresh } from '../components/ui/PullToRefresh'
import { useIsStandalone } from '../hooks/useIsStandalone'

// Framer motion variants cho hiệu ứng xuất hiện mượt mà
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

const cardItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
}

function formatDate(dateStr, locale = 'vi') {
  if (!dateStr) return '--/--/----'
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return '--/--/----'
  if (locale === 'en') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function GameThumb({ src, alt, size = 48, radius = 6 }) {
  const [error, setError] = useState(false)

  if (!src || error) {
    return (
      <div className="achievements-thumb-box" style={{ width: size, height: size, borderRadius: radius }}>
        <Gamepad2 size={size > 40 ? 24 : 18} className="achievements-thumb-fallback" />
      </div>
    )
  }

  return (
    <div className="achievements-thumb-box" style={{ width: size, height: size, borderRadius: radius }}>
      <Image
        src={src}
        alt={alt || 'Game'}
        width={size}
        height={size}
        className="achievements-thumb-img"
        unoptimized
        onError={() => setError(true)}
      />
    </div>
  )
}

function UserProfileCard({ userName, avatarUrl, totalGamesPlayed, totalPlaysLabel }) {
  return (
    <motion.div variants={cardItemVariants} className="achievements-user-card">
      <div className="achievements-user-profile">
        <div className="achievements-user-avatar-wrap">
          <Image
            src={avatarUrl}
            alt={userName}
            width={40}
            height={40}
            className="achievements-user-avatar"
            unoptimized
          />
        </div>
        <div className="achievements-user-name" title={userName}>
          {userName}
        </div>
      </div>
      <div className="achievements-divider-vert" aria-hidden="true" />
      <div className="achievements-user-total">
        <span className="achievements-stat-label-sm">{totalPlaysLabel}</span>
        <span className="achievements-stat-val-md">{totalGamesPlayed}</span>
      </div>
    </motion.div>
  )
}

function MetricCard({ label, value, iconSrc }) {
  return (
    <motion.div variants={cardItemVariants} className="achievements-metric-card">
      <div className="achievements-metric-info">
        <span className="achievements-stat-label-sm">{label}</span>
        <span className="achievements-stat-val-md">{value}</span>
      </div>
      <div className="achievements-metric-icon" aria-hidden="true">
        <Icon src={iconSrc} size={40} color="var(--color-brand-600)" />
      </div>
    </motion.div>
  )
}

function MetricGrid({ totalBoardGamesPlayed, winRate, totalWins, totalLastPlaces, t }) {
  return (
    <div className="achievements-metric-grid">
      <MetricCard label={t('gamesPlayed')} value={totalBoardGamesPlayed} iconSrc="/layer.png" />
      <MetricCard label={t('winRate')} value={`${winRate}%`} iconSrc="/rate.png" />
      <MetricCard label={t('totalWins')} value={totalWins} iconSrc="/cup.png" />
      <MetricCard label={t('lastPlaces')} value={totalLastPlaces} iconSrc="/dislike.png" />
    </div>
  )
}

function RecentPlayCard({ lastPlayedDate, lastPlayedGameName, locale, t }) {
  const isShortName = !lastPlayedGameName || lastPlayedGameName.length < 25

  return (
    <motion.div
      variants={cardItemVariants}
      className={`achievements-recent-card${isShortName ? ' achievements-recent-card--equal' : ''}`}
    >
      <div className="achievements-recent-date-col">
        <span className="achievements-stat-label-sm">{t('recentPlay')}</span>
        <span className="achievements-stat-val-md">{formatDate(lastPlayedDate, locale)}</span>
      </div>
      <div className="achievements-divider-vert" aria-hidden="true" />
      <div className="achievements-recent-game-col">
        <span className="achievements-stat-label-sm">{t('gameLabel')}</span>
        <span className="achievements-recent-game-name" title={lastPlayedGameName}>
          {lastPlayedGameName}
        </span>
      </div>
    </motion.div>
  )
}

function HighlightGameCard({ label, game, noneLabel }) {
  return (
    <motion.div variants={cardItemVariants} className="achievements-highlight-card">
      <div className="achievements-highlight-info">
        <span className="achievements-stat-label-sm">{label}</span>
        <span className="achievements-highlight-name" title={game?.name || noneLabel}>
          {game?.name || noneLabel}
        </span>
      </div>
      <GameThumb src={game?.thumbnail_url} alt={game?.name} size={48} />
    </motion.div>
  )
}

function LeastRecentGroupCard({ game, locale, t }) {
  const router = useRouter()

  return (
    <motion.div variants={cardItemVariants} className="achievements-group-card">
      <div className="achievements-group-header">
        <span className="achievements-stat-label-sm">{t('leastRecentTitle')}</span>
      </div>
      <div className="achievements-group-list">
        {game ? (
          <div
            className="achievements-list-item"
            onClick={() => {
              if (game.match_id) router.push(`/history/${game.match_id}?from=achievements`)
            }}
          >
            <GameThumb src={game.thumbnail_url} alt={game.name} size={48} />
            <div className="achievements-list-item-info">
              <span className="achievements-list-item-title" title={game.name}>
                {game.name}
              </span>
              <span className="achievements-list-item-sub">
                {t('lastPlayedAt', { date: formatDate(game.last_played_at, locale) })}
              </span>
            </div>
            <Icon src="/arrow-right.png" size={24} color="#A3988F" />
          </div>
        ) : (
          <span className="achievements-empty-inline">{t('noData')}</span>
        )}
      </div>
    </motion.div>
  )
}

function TopRecordsGroupCard({ topRecordGames, t }) {
  const router = useRouter()

  return (
    <motion.div variants={cardItemVariants} className="achievements-group-card">
      <div className="achievements-group-header">
        <span className="achievements-stat-label-sm">{t('topRecordsTitle')}</span>
      </div>
      <div className="achievements-group-list">
        {topRecordGames.length > 0 ? (
          topRecordGames.map((game, idx) => (
            <div
              className="achievements-list-item"
              key={game.board_game_id || idx}
              onClick={() => {
                if (game.match_id) router.push(`/history/${game.match_id}?from=achievements`)
              }}
            >
              <GameThumb src={game.thumbnail_url} alt={game.name} size={48} />
              <div className="achievements-list-item-info">
                <span className="achievements-list-item-title" title={game.name}>
                  {game.name}
                </span>
                <span className="achievements-list-item-sub">
                  {t('bestScore', { score: game.best_score })}
                </span>
              </div>
              <Icon src="/arrow-right.png" size={24} color="#A3988F" />
            </div>
          ))
        ) : (
          <span className="achievements-empty-inline">{t('noRecords')}</span>
        )}
      </div>
    </motion.div>
  )
}

function AchievementsSkeleton() {
  return (
    <>
      {/* 2. User Profile Banner Skeleton */}
      <div className="achievements-user-card" aria-hidden="true">
        <div className="achievements-user-profile">
          <div className="achievements-skeleton-box" style={{ width: 40, height: 40, borderRadius: '50%', flexShrink: 0 }} />
          <div className="achievements-skeleton-box" style={{ width: 90, height: 18, borderRadius: 4 }} />
        </div>
        <div className="achievements-divider-vert" />
        <div className="achievements-user-total">
          <div className="achievements-skeleton-box" style={{ width: 70, height: 12, borderRadius: 4, marginBottom: 4 }} />
          <div className="achievements-skeleton-box" style={{ width: 50, height: 18, borderRadius: 4 }} />
        </div>
      </div>

      {/* 3. 2x2 Metric Grid Skeleton */}
      <div className="achievements-metric-grid" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="achievements-metric-card">
            <div className="achievements-metric-info">
              <div className="achievements-skeleton-box" style={{ width: 65, height: 12, borderRadius: 4, marginBottom: 4 }} />
              <div className="achievements-skeleton-box" style={{ width: 45, height: 18, borderRadius: 4 }} />
            </div>
            <div className="achievements-skeleton-box" style={{ width: 36, height: 36, borderRadius: 8, flexShrink: 0 }} />
          </div>
        ))}
      </div>

      {/* 4. Recent Play Skeleton */}
      <div className="achievements-recent-card" aria-hidden="true">
        <div className="achievements-recent-date-col">
          <div className="achievements-skeleton-box" style={{ width: 80, height: 12, borderRadius: 4, marginBottom: 4 }} />
          <div className="achievements-skeleton-box" style={{ width: 70, height: 18, borderRadius: 4 }} />
        </div>
        <div className="achievements-divider-vert" />
        <div className="achievements-recent-game-col">
          <div className="achievements-skeleton-box" style={{ width: 40, height: 12, borderRadius: 4, marginBottom: 4 }} />
          <div className="achievements-skeleton-box" style={{ width: '80%', height: 18, borderRadius: 4 }} />
        </div>
      </div>

      {/* 5. Highlight Cards Skeleton */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="achievements-highlight-card" aria-hidden="true">
          <div className="achievements-highlight-info">
            <div className="achievements-skeleton-box" style={{ width: 110, height: 12, borderRadius: 4, marginBottom: 4 }} />
            <div className="achievements-skeleton-box" style={{ width: '70%', height: 18, borderRadius: 4 }} />
          </div>
          <div className="achievements-skeleton-box" style={{ width: 48, height: 48, borderRadius: 6, flexShrink: 0 }} />
        </div>
      ))}
    </>
  )
}

// Biến cờ ghi nhớ trạng thái đã chạy animation thành tựu trong phiên làm việc
let hasPlayedAchievementsAnimation = false

export function AchievementsShell() {
  const locale = useLocale()
  const t = useTranslations('achievements')
  const { user, refreshProfile } = useAuthStore()
  const [isInitializing, setIsInitializing] = useState(!user?.stats)
  const isStandalone = useIsStandalone()
  const [shouldAnimate] = useState(!hasPlayedAchievementsAnimation)

  useEffect(() => {
    if (!hasPlayedAchievementsAnimation) {
      hasPlayedAchievementsAnimation = true
    }
  }, [])

  useEffect(() => {
    async function loadData() {
      try {
        await refreshProfile()
      } catch (error) {
        console.error('Lỗi khi tải thông tin thành tựu:', error)
      } finally {
        setIsInitializing(false)
      }
    }

    loadData()
  }, [refreshProfile])

  // Trích xuất các chỉ số trực tiếp từ user.stats đã được Backend xử lý sẵn
  const userName = user?.name || t('defaultPlayer')
  const avatarUrl = user?.avatar_url || user?.avatar || '/avatar-default.svg'

  const totalGamesPlayed = user?.stats?.total_games_played ?? 0
  const totalBoardGamesPlayed = user?.stats?.total_board_games_played ?? 0
  const winRate = user?.stats?.win_rate ?? 0
  const totalWins = user?.stats?.total_wins ?? 0
  const totalLastPlaces = user?.stats?.total_last_places ?? 0

  const lastPlayedDate = user?.stats?.last_played_game?.play_date || user?.stats?.last_played_at
  const lastPlayedGameName = user?.stats?.last_played_game?.name || t('none')

  const mostPlayedGame = user?.stats?.most_played_game || null
  const mostWonGame = user?.stats?.most_won_game || null
  const mostLostGame = user?.stats?.most_lost_game || null

  const topRecordGames = user?.stats?.top_record_games || []
  const leastRecentlyPlayedGame = user?.stats?.least_recently_played_game || null

  return (
    <ProtectedScreen>
      <div className="app-shell screen-achievements">
        <div className="achievements-screen has-ptr">
          <Header />

          <PullToRefresh onRefresh={async () => {
            try {
              await refreshProfile()
            } catch (err) {
              console.error('Pull to refresh failed:', err)
            }
          }}>
            <div className="achievements-content">
              {/* 1. Title Banner */}
              <div className="achievements-title-banner">
                {locale === 'en' ? (
                  <h1 className="achievements-title-text">
                    <Crown size={20} strokeWidth={2.2} aria-hidden="true" />
                    <span>{t('title')}</span>
                  </h1>
                ) : (
                  <>
                    <h1 className="visually-hidden">{t('title')}</h1>
                    <Image
                      src="/image-header-ach.png"
                      alt={t('title')}
                      width={220}
                      height={28}
                      priority
                      className="achievements-title-image"
                      unoptimized
                    />
                  </>
                )}
              </div>

              {isInitializing ? (
                <AchievementsSkeleton />
              ) : (
                <motion.div
                  className="achievements-cards-container"
                  variants={containerVariants}
                  initial={shouldAnimate ? 'hidden' : false}
                  animate="visible"
                >
                  {/* 2. User Profile Banner Card */}
                  <UserProfileCard
                    userName={userName}
                    avatarUrl={avatarUrl}
                    totalGamesPlayed={totalGamesPlayed}
                    totalPlaysLabel={t('totalPlays')}
                  />

                  {/* 3. 2x2 Metric Grid Cards */}
                  <MetricGrid
                    totalBoardGamesPlayed={totalBoardGamesPlayed}
                    winRate={winRate}
                    totalWins={totalWins}
                    totalLastPlaces={totalLastPlaces}
                    t={t}
                  />

                  {/* 4. Recent Play Card */}
                  <RecentPlayCard
                    lastPlayedDate={lastPlayedDate}
                    lastPlayedGameName={lastPlayedGameName}
                    locale={locale}
                    t={t}
                  />

                  {/* 5. Highlight Game Cards */}
                  <HighlightGameCard label={t('mostPlayed')} game={mostPlayedGame} noneLabel={t('none')} />
                  <HighlightGameCard label={t('mostWon')} game={mostWonGame} noneLabel={t('none')} />
                  <HighlightGameCard label={t('mostLost')} game={mostLostGame} noneLabel={t('none')} />

                  {/* 6. Game lâu rồi chưa chơi */}
                  <LeastRecentGroupCard game={leastRecentlyPlayedGame} locale={locale} t={t} />

                  {/* 7. Danh sách game có điểm cao kỷ lục */}
                  <TopRecordsGroupCard topRecordGames={topRecordGames} t={t} />
                </motion.div>
              )}
            </div>
          </PullToRefresh>
        </div>
        <BottomNav />
      </div>
    </ProtectedScreen>
  )
}
