import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check, Clock, ExternalLink, Loader2, Plus, RefreshCw, Users } from 'lucide-react'
import {
  addBoardGameToGroup,
  getBoardGames,
  importBggBoardGameToGroup,
  searchBggBoardGames,
} from '../../api/backendService'
import { Icon } from '../ui/Icon'
import { SwitchTabs } from '../ui/SwitchTabs'
import { EmptyState } from '../ui/EmptyState'
import { Button } from '../ui/Button'

const SOURCE_TABS = [
  { value: 'library', label: 'Thư viện mẫu' },
  { value: 'bgg', label: 'BoardGameGeek' },
]

const BGG_DEFAULT_LIMIT = 10
const BGG_DEBOUNCE_MS = 550

function formatPlayTime(item) {
  const minT = item.min_play_time ?? item.minPlayTime
  const maxT = item.max_play_time ?? item.maxPlayTime
  if (minT && maxT) {
    return minT === maxT ? `${minT} phút` : `${minT}-${maxT} phút`
  }
  const single = minT || maxT || item.play_time || item.playing_time
  return single ? `${single} phút` : ''
}

function CatalogSkeletonList({ count = 5 }) {
  return (
    <div className="gcm-list" aria-busy="true" aria-label="Đang tải danh sách trò chơi">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="gcm-skeleton-card">
          <div className="gcm-skeleton-thumb" />
          <div className="gcm-skeleton-lines">
            <div className="gcm-skeleton-line gcm-skeleton-line--title" />
            <div className="gcm-skeleton-line gcm-skeleton-line--sub" />
          </div>
          <div className="gcm-skeleton-btn" />
        </div>
      ))}
    </div>
  )
}

export function GroupCatalogModal({
  isOpen,
  groupId,
  existingGames = [],
  onClose,
  onAdded,
  toast,
}) {
  const [activeTab, setActiveTab] = useState('library')
  const [search, setSearch] = useState('')

  const [catalogGames, setCatalogGames] = useState([])
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(false)
  const [addingId, setAddingId] = useState('')

  const [bggGames, setBggGames] = useState([])
  const [isSearchingBgg, setIsSearchingBgg] = useState(false)
  const [hasSearchedBgg, setHasSearchedBgg] = useState(false)
  const [lastBggQuery, setLastBggQuery] = useState('')
  const [bggError, setBggError] = useState('')
  const [importingBggId, setImportingBggId] = useState(null)

  const [addedCount, setAddedCount] = useState(0)
  const [addedLocalIds, setAddedLocalIds] = useState(() => new Set())
  const [addedLocalBggIds, setAddedLocalBggIds] = useState(() => new Set())

  const [viewportStyle, setViewportStyle] = useState(null)
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false)

  const inputRef = useRef(null)
  const contentRef = useRef(null)
  const bggRequestIdRef = useRef(0)
  const bggDebounceTimerRef = useRef(null)
  const lastBggQueryRef = useRef(null)

  const existingIdSet = useMemo(() => {
    const set = new Set((existingGames || []).map((g) => String(g.id || g._id)))
    addedLocalIds.forEach((id) => set.add(id))
    return set
  }, [existingGames, addedLocalIds])

  const existingBggIdSet = useMemo(() => {
    const set = new Set(
      (existingGames || [])
        .map((g) => Number(g.bgg_id ?? g.bggId))
        .filter((id) => Number.isFinite(id) && id > 0)
    )
    addedLocalBggIds.forEach((id) => set.add(id))
    return set
  }, [existingGames, addedLocalBggIds])

  // Reset state mỗi khi mở modal
  useEffect(() => {
    if (!isOpen) return
    setActiveTab('library')
    setSearch('')
    setBggGames([])
    setHasSearchedBgg(false)
    setLastBggQuery('')
    lastBggQueryRef.current = null
    setBggError('')
    setAddedCount(0)
    setAddedLocalIds(new Set())
    setAddedLocalBggIds(new Set())
  }, [isOpen])

  // Đồng bộ kích thước modal với VisualViewport để không bao giờ bị bàn phím mobile che khuất
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') {
      setViewportStyle(null)
      setIsKeyboardOpen(false)
      return
    }

    const prevBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const syncViewport = () => {
      const vv = window.visualViewport
      if (!vv) {
        setViewportStyle(null)
        setIsKeyboardOpen(false)
        return
      }
      const height = Math.round(vv.height)
      const offsetTop = Math.max(0, Math.round(vv.offsetTop))
      setViewportStyle({
        height: `${height}px`,
        top: `${offsetTop}px`,
      })
      const isMobile = window.innerWidth < 640
      setIsKeyboardOpen(isMobile && height < window.innerHeight * 0.78)
    }

    syncViewport()
    const vv = window.visualViewport
    if (vv) {
      vv.addEventListener('resize', syncViewport)
      vv.addEventListener('scroll', syncViewport)
    }
    window.addEventListener('resize', syncViewport)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevBodyOverflow
      if (vv) {
        vv.removeEventListener('resize', syncViewport)
        vv.removeEventListener('scroll', syncViewport)
      }
      window.removeEventListener('resize', syncViewport)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // Tải thư viện mẫu (debounce 200ms)
  useEffect(() => {
    if (!isOpen) return
    let cancelled = false

    async function loadCatalog() {
      setIsLoadingLibrary(true)
      try {
        const res = await getBoardGames({ search: search.trim() || undefined, limit: 50 })
        if (!cancelled) {
          setCatalogGames(res?.items || [])
        }
      } catch {
        if (!cancelled) {
          toast?.('Không thể tải kho game mẫu')
        }
      } finally {
        if (!cancelled) {
          setIsLoadingLibrary(false)
        }
      }
    }

    const timer = setTimeout(loadCatalog, 200)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [isOpen, search, toast])

  const executeSearchBgg = useCallback(
    async (rawQuery) => {
      const q = (rawQuery ?? search).trim()
      if (!groupId) return
      if (q.length === 1) return

      if (bggDebounceTimerRef.current) {
        clearTimeout(bggDebounceTimerRef.current)
        bggDebounceTimerRef.current = null
      }

      const reqId = ++bggRequestIdRef.current
      lastBggQueryRef.current = q
      setIsSearchingBgg(true)
      setBggError('')
      setHasSearchedBgg(true)
      setLastBggQuery(q)

      try {
        const items = await searchBggBoardGames(groupId, q, BGG_DEFAULT_LIMIT)
        if (bggRequestIdRef.current === reqId) {
          setBggGames(items || [])
        }
      } catch (error) {
        if (bggRequestIdRef.current === reqId) {
          setBggGames([])
          setBggError(error?.message || 'Không thể tìm kiếm trên BoardGameGeek lúc này')
        }
      } finally {
        if (bggRequestIdRef.current === reqId) {
          setIsSearchingBgg(false)
        }
      }
    },
    [groupId, search]
  )

  // Tự động tải BGG: chưa nhập từ khóa -> load 10 game thịnh hành; gõ >= 2 ký tự -> debounce tránh gọi API liên tục
  useEffect(() => {
    if (!isOpen || activeTab !== 'bgg' || !groupId) return

    const trimmed = search.trim()
    if (trimmed.length === 1) {
      setBggError('')
      return
    }

    if (hasSearchedBgg && lastBggQueryRef.current === trimmed && !bggError) {
      return
    }

    const delay = trimmed.length === 0 ? (hasSearchedBgg ? 250 : 0) : BGG_DEBOUNCE_MS
    bggDebounceTimerRef.current = setTimeout(() => {
      executeSearchBgg(trimmed)
    }, delay)

    return () => {
      if (bggDebounceTimerRef.current) {
        clearTimeout(bggDebounceTimerRef.current)
        bggDebounceTimerRef.current = null
      }
    }
  }, [isOpen, activeTab, search, groupId, hasSearchedBgg, bggError, executeSearchBgg])

  const handleTabChange = useCallback((nextTab) => {
    setActiveTab(nextTab)
    if (contentRef.current) {
      contentRef.current.scrollTop = 0
    }
  }, [])

  const handleSwitchToBggAndSearch = useCallback(() => {
    setActiveTab('bgg')
    if (contentRef.current) {
      contentRef.current.scrollTop = 0
    }
    inputRef.current?.blur()
    executeSearchBgg(search)
  }, [executeSearchBgg, search])

  if (!isOpen) return null

  const trimmedSearch = search.trim()
  const canSearchBgg = Boolean(groupId) && trimmedSearch.length >= 2

  async function handleAddGame(game) {
    const targetId = String(game.id || game._id)
    if (!groupId || !targetId) return

    setAddingId(targetId)
    try {
      await addBoardGameToGroup(groupId, targetId)
      setAddedLocalIds((prev) => {
        const next = new Set(prev)
        next.add(targetId)
        return next
      })
      setAddedCount((c) => c + 1)
      toast?.(`Đã thêm "${game.name}" vào Tủ game của nhóm`)
      onAdded?.()
    } catch (error) {
      toast?.(error?.message || 'Không thể thêm game vào tủ nhóm')
    } finally {
      setAddingId('')
    }
  }

  async function handleImportBggGame(bggGame) {
    const bggId = Number(bggGame?.bgg_id)
    if (!groupId || !bggId) return

    setImportingBggId(bggId)
    try {
      const created = await importBggBoardGameToGroup(groupId, bggId)
      setAddedLocalBggIds((prev) => {
        const next = new Set(prev)
        next.add(bggId)
        return next
      })
      if (created?.id || created?._id) {
        setAddedLocalIds((prev) => {
          const next = new Set(prev)
          next.add(String(created.id || created._id))
          return next
        })
      }
      setBggGames((prev) =>
        prev.map((item) =>
          item.bgg_id === bggId ? { ...item, already_in_group: true } : item
        )
      )
      setAddedCount((c) => c + 1)
      toast?.(`Đã nhập "${created?.name || bggGame.name}" từ BGG vào Tủ game`)
      onAdded?.()
    } catch (error) {
      toast?.(error?.message || 'Không thể nhập game từ BoardGameGeek')
    } finally {
      setImportingBggId(null)
    }
  }

  function handleSearchSubmit(e) {
    e.preventDefault()
    if (activeTab === 'bgg') {
      if (canSearchBgg && !isSearchingBgg) {
        inputRef.current?.blur()
        executeSearchBgg(trimmedSearch)
      }
    } else if (catalogGames.length === 0 && canSearchBgg) {
      handleSwitchToBggAndSearch()
    } else {
      inputRef.current?.blur()
    }
  }

  function handleClearSearch() {
    setSearch('')
    setBggError('')
    inputRef.current?.focus()
  }

  return (
    <div
      className="gcm-backdrop"
      style={viewportStyle || undefined}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gcm-modal-title"
    >
      <div className="gcm-sheet" onClick={(e) => e.stopPropagation()}>
        {/* Header cố định */}
        <div className="gcm-header">
          <div className="gcm-header-title-wrap">
            <h2 id="gcm-modal-title" className="gcm-header-title">
              Thêm Game Vào Tủ
            </h2>
            {addedCount > 0 ? (
              <span className="gcm-added-badge">+{addedCount} vừa thêm</span>
            ) : null}
          </div>
          <button
            type="button"
            className="gcm-close-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            <Icon src="/close-icon.svg" color="var(--color-white)" size={20} />
          </button>
        </div>

        {/* Vùng điều khiển cố định: Thanh tìm kiếm + SwitchTabs */}
        <div className="gcm-controls">
          <form className="gcm-search-box" onSubmit={handleSearchSubmit}>
            <span className="gcm-search-icon" aria-hidden="true">
              <Icon src="/search.png" color="var(--color-gray-40)" size={20} />
            </span>
            <input
              ref={inputRef}
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="gcm-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                activeTab === 'library'
                  ? 'Tìm tên game trong thư viện mẫu...'
                  : 'Nhập tên tiếng Anh trên BGG (vd: Catan)...'
              }
              aria-label="Tìm kiếm board game"
            />
            {search ? (
              <button
                type="button"
                className="gcm-search-clear"
                onClick={handleClearSearch}
                aria-label="Xóa từ khóa"
              >
                <Icon src="/cancel.png" color="var(--color-gray-40)" size={20} />
              </button>
            ) : null}
            {activeTab === 'bgg' ? (
              <button
                type="submit"
                className="gcm-search-submit"
                disabled={!canSearchBgg || isSearchingBgg}
              >
                {isSearchingBgg ? (
                  <Loader2 size={16} className="gcm-spin" />
                ) : (
                  'Tìm'
                )}
              </button>
            ) : null}
          </form>

          <SwitchTabs
            options={SOURCE_TABS}
            value={activeTab}
            onChange={handleTabChange}
            ariaLabel="Chọn nguồn thêm board game"
          />
        </div>

        {/* Vùng danh sách cuộn độc lập */}
        <div ref={contentRef} className="gcm-content">
          {activeTab === 'library' ? (
            <>
              <div className="gcm-meta-bar">
                <span className="gcm-meta-count">
                  {isLoadingLibrary
                    ? 'Đang tìm trong thư viện...'
                    : `${catalogGames.length} trò chơi trong thư viện mẫu`}
                </span>
              </div>

              {isLoadingLibrary ? (
                <CatalogSkeletonList count={5} />
              ) : catalogGames.length === 0 ? (
                <div className="gcm-empty-wrap">
                  <EmptyState
                    imageSrc="/not-found.png"
                    imageWidth={88}
                    imageHeight={88}
                    title={
                      trimmedSearch
                        ? `Không thấy "${trimmedSearch}" trong thư viện`
                        : 'Thư viện mẫu chưa có dữ liệu'
                    }
                    description={
                      canSearchBgg
                        ? 'Bạn có thể tìm trực tiếp trên kho dữ liệu BoardGameGeek và nhập tự động về tủ nhóm.'
                        : 'Nhập ít nhất 2 ký tự để tìm và thêm game trực tiếp từ BoardGameGeek.'
                    }
                    actionText={
                      canSearchBgg
                        ? `Tìm "${trimmedSearch}" trên BGG`
                        : undefined
                    }
                    onAction={canSearchBgg ? handleSwitchToBggAndSearch : undefined}
                  />
                </div>
              ) : (
                <div className="gcm-list">
                  {catalogGames.map((game) => {
                    const gid = String(game.id || game._id)
                    const alreadyInCabinet = existingIdSet.has(gid)
                    const isAdding = addingId === gid
                    const minP = game.min_players ?? game.minPlayers ?? 2
                    const maxP = game.max_players ?? game.maxPlayers ?? 6
                    const thumb = game.thumbnail_url || game.thumbnailUrl || ''
                    const playTime = formatPlayTime(game)

                    return (
                      <div key={gid} className="gcm-game-card">
                        <div className="gcm-game-left">
                          <div className="gcm-game-thumb">
                            {thumb ? (
                              <img src={thumb} alt={game.name} loading="lazy" />
                            ) : (
                              <span>{game.name?.slice(0, 2).toUpperCase() || 'BG'}</span>
                            )}
                          </div>
                          <div className="gcm-game-info">
                            <div className="gcm-game-title">{game.name}</div>
                            <div className="gcm-game-sub">
                              <span className="gcm-game-sub-item">
                                <Users size={12} aria-hidden="true" />
                                {minP}-{maxP} người
                              </span>
                              {playTime ? (
                                <span className="gcm-game-sub-item">
                                  <Clock size={12} aria-hidden="true" />
                                  {playTime}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>

                        {alreadyInCabinet ? (
                          <span className="gcm-added-pill">
                            <Check size={14} aria-hidden="true" />
                            Đã có
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="gcm-add-btn"
                            disabled={isAdding || Boolean(addingId)}
                            onClick={() => handleAddGame(game)}
                          >
                            {isAdding ? (
                              <Loader2 size={14} className="gcm-spin" aria-hidden="true" />
                            ) : (
                              <Plus size={14} aria-hidden="true" />
                            )}
                            <span>{isAdding ? 'Đang thêm' : 'Thêm'}</span>
                          </button>
                        )}
                      </div>
                    )
                  })}

                  {canSearchBgg ? (
                    <div className="gcm-bgg-banner">
                      <span>Chưa thấy đúng game bạn cần?</span>
                      <button
                        type="button"
                        className="gcm-bgg-banner-btn"
                        onClick={handleSwitchToBggAndSearch}
                      >
                        Tìm trên BGG →
                      </button>
                    </div>
                  ) : null}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="gcm-meta-bar">
                <span className="gcm-meta-count">
                  {isSearchingBgg
                    ? trimmedSearch
                      ? `Đang tìm "${trimmedSearch}" trên BGG...`
                      : 'Đang tải 10 game thịnh hành trên BGG...'
                    : trimmedSearch.length === 1
                      ? 'Nhập thêm ít nhất 1 ký tự để tìm trên BGG'
                      : lastBggQuery
                        ? `${bggGames.length} kết quả từ BGG cho "${lastBggQuery}"`
                        : `${bggGames.length} game thịnh hành trên BGG`}
                </span>
                <a
                  href="https://boardgamegeek.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gcm-bgg-credit"
                >
                  Powered by BGG
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>

              <div className="gcm-info-note">
                Game nhập từ BGG tự động lấy ảnh bìa, số người chơi, thời lượng và mặc định tính{' '}
                <strong>Điểm tổng</strong> để nhóm chơi ngay.
              </div>

              {isSearchingBgg || !hasSearchedBgg ? (
                <CatalogSkeletonList count={5} />
              ) : bggError ? (
                <div className="gcm-error-box">
                  <p className="gcm-error-text">{bggError}</p>
                  <button
                    type="button"
                    className="gcm-retry-btn"
                    onClick={() => executeSearchBgg(trimmedSearch)}
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    Thử lại
                  </button>
                </div>
              ) : bggGames.length === 0 ? (
                <div className="gcm-empty-wrap">
                  <EmptyState
                    imageSrc="/not-found.png"
                    imageWidth={88}
                    imageHeight={88}
                    title={
                      lastBggQuery
                        ? `Không tìm thấy "${lastBggQuery}"`
                        : 'Chưa tải được danh sách game từ BGG'
                    }
                    description={
                      lastBggQuery
                        ? 'Hãy thử lại với tên tiếng Anh gốc hoặc từ khóa ngắn gọn hơn.'
                        : 'Vui lòng thử lại sau vài giây hoặc nhập tên game tiếng Anh để tìm.'
                    }
                  />
                </div>
              ) : (
                <div className="gcm-list">
                  {bggGames.map((item) => {
                    const bggId = Number(item.bgg_id)
                    const alreadyInCabinet =
                      Boolean(item.already_in_group) ||
                      existingBggIdSet.has(bggId) ||
                      (item.existing_board_game_id &&
                        existingIdSet.has(String(item.existing_board_game_id)))
                    const isImporting = importingBggId === bggId
                    const playTime = formatPlayTime(item)

                    return (
                      <div key={item.bgg_id} className="gcm-game-card">
                        <div className="gcm-game-left">
                          <div className="gcm-game-thumb">
                            {item.thumbnail_url ? (
                              <img src={item.thumbnail_url} alt={item.name} loading="lazy" />
                            ) : (
                              <span>{item.name?.slice(0, 2).toUpperCase() || 'BG'}</span>
                            )}
                          </div>
                          <div className="gcm-game-info">
                            <div className="gcm-game-title">
                              {item.name}
                              {item.year_published ? (
                                <span className="gcm-game-year"> ({item.year_published})</span>
                              ) : null}
                            </div>
                            <div className="gcm-game-sub">
                              <span className="gcm-game-sub-item">
                                <Users size={12} aria-hidden="true" />
                                {item.min_players}-{item.max_players} người
                              </span>
                              {playTime ? (
                                <span className="gcm-game-sub-item">
                                  <Clock size={12} aria-hidden="true" />
                                  {playTime}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>

                        {alreadyInCabinet ? (
                          <span className="gcm-added-pill">
                            <Check size={14} aria-hidden="true" />
                            Đã có
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="gcm-add-btn"
                            disabled={isImporting || importingBggId !== null}
                            onClick={() => handleImportBggGame(item)}
                          >
                            {isImporting ? (
                              <Loader2 size={14} className="gcm-spin" aria-hidden="true" />
                            ) : (
                              <Plus size={14} aria-hidden="true" />
                            )}
                            <span>{isImporting ? 'Đang nhập' : 'Thêm'}</span>
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer cố định — tự ẩn trên mobile khi bàn phím đang mở để nhường không gian cho kết quả */}
        {!isKeyboardOpen ? (
          <div className="gcm-footer">
            <span className="gcm-footer-status">
              {addedCount > 0
                ? `Đã thêm ${addedCount} game vào tủ nhóm`
                : 'Chọn "+ Thêm" để đưa game vào tủ'}
            </span>
            <Button
              variant={addedCount > 0 ? 'primary' : 'secondary'}
              size="sm"
              onClick={onClose}
            >
              {addedCount > 0 ? `Xong (${addedCount})` : 'Đóng'}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
