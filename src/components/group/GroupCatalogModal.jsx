import React, { useEffect, useMemo, useState } from 'react'
import {
  addBoardGameToGroup,
  getBoardGames,
  importBggBoardGameToGroup,
  searchBggBoardGames,
} from '../../api/backendService'

export function GroupCatalogModal({
  isOpen,
  groupId,
  existingGames = [],
  onClose,
  onAdded,
  toast,
}) {
  const [search, setSearch] = useState('')
  const [catalogGames, setCatalogGames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [addingId, setAddingId] = useState('')

  const [bggGames, setBggGames] = useState([])
  const [isSearchingBgg, setIsSearchingBgg] = useState(false)
  const [hasSearchedBgg, setHasSearchedBgg] = useState(false)
  const [bggError, setBggError] = useState('')
  const [importingBggId, setImportingBggId] = useState(null)

  const existingIdSet = useMemo(
    () => new Set((existingGames || []).map((g) => String(g.id || g._id))),
    [existingGames]
  )

  const existingBggIdSet = useMemo(
    () =>
      new Set(
        (existingGames || [])
          .map((g) => Number(g.bgg_id ?? g.bggId))
          .filter((id) => Number.isFinite(id) && id > 0)
      ),
    [existingGames]
  )

  useEffect(() => {
    if (!isOpen) return
    let cancelled = false

    async function loadCatalog() {
      setIsLoading(true)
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
          setIsLoading(false)
        }
      }
    }

    const timer = setTimeout(loadCatalog, 200)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [isOpen, search, toast])

  // Reset kết quả BGG cũ khi đổi từ khóa hoặc đóng modal
  useEffect(() => {
    setBggGames([])
    setHasSearchedBgg(false)
    setBggError('')
  }, [search, isOpen])

  if (!isOpen) return null

  const trimmedSearch = search.trim()
  const canSearchBgg = Boolean(groupId) && trimmedSearch.length >= 2

  async function handleAddGame(game) {
    const targetId = String(game.id || game._id)
    if (!groupId || !targetId) return

    setAddingId(targetId)
    try {
      await addBoardGameToGroup(groupId, targetId)
      toast?.(`Đã thêm "${game.name}" vào Tủ game của nhóm`)
      onAdded?.()
    } catch (error) {
      toast?.(error?.message || 'Không thể thêm game vào tủ nhóm')
    } finally {
      setAddingId('')
    }
  }

  async function handleSearchBgg() {
    if (!canSearchBgg) {
      toast?.('Vui lòng nhập ít nhất 2 ký tự để tìm trên BoardGameGeek')
      return
    }

    setIsSearchingBgg(true)
    setBggError('')
    setHasSearchedBgg(true)
    try {
      const items = await searchBggBoardGames(groupId, trimmedSearch, 15)
      setBggGames(items || [])
    } catch (error) {
      setBggGames([])
      setBggError(error?.message || 'Không thể tìm kiếm trên BoardGameGeek lúc này')
    } finally {
      setIsSearchingBgg(false)
    }
  }

  async function handleImportBggGame(bggGame) {
    const bggId = Number(bggGame?.bgg_id)
    if (!groupId || !bggId) return

    setImportingBggId(bggId)
    try {
      const created = await importBggBoardGameToGroup(groupId, bggId)
      setBggGames((prev) =>
        prev.map((item) =>
          item.bgg_id === bggId ? { ...item, already_in_group: true } : item
        )
      )
      toast?.(`Đã nhập "${created?.name || bggGame.name}" từ BGG vào Tủ game của nhóm`)
      onAdded?.()
    } catch (error) {
      toast?.(error?.message || 'Không thể nhập game từ BoardGameGeek')
    } finally {
      setImportingBggId(null)
    }
  }

  return (
    <div className="group-modal-backdrop" onClick={onClose}>
      <div className="group-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="group-modal-header">
          <h2>Thêm Game Vào Tủ Nhóm</h2>
          <button type="button" className="group-modal-close" onClick={onClose} aria-label="Đóng">
            ✕
          </button>
        </div>

        <div className="group-modal-body">
          <div className="group-field">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && catalogGames.length === 0 && canSearchBgg && !isSearchingBgg) {
                  e.preventDefault()
                  handleSearchBgg()
                }
              }}
              placeholder="Nhập tên board game (Thư viện mẫu hoặc BGG)..."
            />
          </div>

          {isLoading ? (
            <div className="group-note-box">Đang tải danh sách thư viện mẫu...</div>
          ) : catalogGames.length === 0 ? (
            <div className="group-bgg-fallback-box">
              <div className="group-bgg-fallback-text">
                {trimmedSearch
                  ? `Không tìm thấy "${trimmedSearch}" trong thư viện nội bộ.`
                  : 'Chưa có tựa game phù hợp trong thư viện nội bộ.'}
              </div>
              {canSearchBgg ? (
                <button
                  type="button"
                  className="group-bgg-search-btn"
                  disabled={isSearchingBgg}
                  onClick={handleSearchBgg}
                >
                  {isSearchingBgg
                    ? 'Đang tìm trên BoardGameGeek...'
                    : `Tìm "${trimmedSearch}" trên BoardGameGeek`}
                </button>
              ) : (
                <div className="group-bgg-hint">
                  Nhập ít nhất 2 ký tự để tìm và thêm game trực tiếp từ BoardGameGeek.
                </div>
              )}
            </div>
          ) : (
            <div className="group-member-list">
              {catalogGames.map((game) => {
                const gid = String(game.id || game._id)
                const alreadyInCabinet = existingIdSet.has(gid)
                const minP = game.min_players ?? game.minPlayers ?? 2
                const maxP = game.max_players ?? game.maxPlayers ?? 6
                const thumb = game.thumbnail_url || game.thumbnailUrl || ''

                return (
                  <div key={gid} className="group-catalog-item">
                    <div className="group-catalog-left">
                      <div className="group-catalog-thumb">
                        {thumb ? (
                          <img src={thumb} alt={game.name} loading="lazy" />
                        ) : (
                          <span>{game.name?.slice(0, 2).toUpperCase() || 'BG'}</span>
                        )}
                      </div>
                      <div className="group-catalog-meta">
                        <div className="group-catalog-title">{game.name}</div>
                        <div className="group-catalog-sub">
                          {minP}-{maxP} người chơi
                        </div>
                      </div>
                    </div>

                    {alreadyInCabinet ? (
                      <span className="group-role-badge">Đã có trong tủ</span>
                    ) : (
                      <button
                        type="button"
                        className="group-action-chip primary"
                        disabled={addingId === gid}
                        onClick={() => handleAddGame(game)}
                      >
                        {addingId === gid ? 'Đang thêm...' : '+ Thêm vào tủ'}
                      </button>
                    )}
                  </div>
                )
              })}

              {canSearchBgg && !hasSearchedBgg ? (
                <div className="group-bgg-inline-trigger">
                  <span>Không thấy đúng game bạn cần?</span>
                  <button
                    type="button"
                    className="group-bgg-link-btn"
                    disabled={isSearchingBgg}
                    onClick={handleSearchBgg}
                  >
                    {isSearchingBgg ? 'Đang tìm BGG...' : 'Tìm trên BoardGameGeek'}
                  </button>
                </div>
              ) : null}
            </div>
          )}

          {hasSearchedBgg ? (
            <div className="group-bgg-section">
              <div className="group-bgg-section-header">
                <span className="group-bgg-section-title">Kết quả từ BoardGameGeek</span>
                <a
                  href="https://boardgamegeek.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group-bgg-badge"
                  style={{ textDecoration: 'none' }}
                >
                  Powered by BGG ↗
                </a>
              </div>

              <div className="group-note-box">
                Game nhập từ BGG sẽ tự động lấy ảnh bìa, số người chơi và thời lượng; mặc định tính theo{' '}
                <strong>Điểm tổng</strong> để nhóm chơi ngay và gửi duyệt lên Thư viện chung.
              </div>

              {isSearchingBgg ? (
                <div className="group-note-box">Đang tìm kiếm trên BoardGameGeek...</div>
              ) : bggError ? (
                <div className="group-bgg-error">{bggError}</div>
              ) : bggGames.length === 0 ? (
                <div className="group-note-box">
                  Không tìm thấy board game nào trên BoardGameGeek với từ khóa &ldquo;{trimmedSearch}&rdquo;.
                  Hãy thử tên tiếng Anh gốc của game.
                </div>
              ) : (
                <div className="group-member-list">
                  {bggGames.map((item) => {
                    const alreadyInCabinet =
                      Boolean(item.already_in_group) ||
                      existingBggIdSet.has(Number(item.bgg_id)) ||
                      (item.existing_board_game_id &&
                        existingIdSet.has(String(item.existing_board_game_id)))
                    const isImporting = importingBggId === item.bgg_id
                    const timeLabel =
                      item.min_play_time && item.max_play_time
                        ? item.min_play_time === item.max_play_time
                          ? `${item.min_play_time} phút`
                          : `${item.min_play_time}-${item.max_play_time} phút`
                        : ''

                    return (
                      <div key={item.bgg_id} className="group-catalog-item">
                        <div className="group-catalog-left">
                          <div className="group-catalog-thumb">
                            {item.thumbnail_url ? (
                              <img src={item.thumbnail_url} alt={item.name} loading="lazy" />
                            ) : (
                              <span>{item.name?.slice(0, 2).toUpperCase() || 'BG'}</span>
                            )}
                          </div>
                          <div className="group-catalog-meta">
                            <div className="group-catalog-title">
                              {item.name}
                              {item.year_published ? (
                                <span className="group-bgg-year"> ({item.year_published})</span>
                              ) : null}
                            </div>
                            <div className="group-catalog-sub">
                              {item.min_players}-{item.max_players} người chơi
                              {timeLabel ? ` • ${timeLabel}` : ''}
                            </div>
                          </div>
                        </div>

                        {alreadyInCabinet ? (
                          <span className="group-role-badge">Đã có trong tủ</span>
                        ) : (
                          <button
                            type="button"
                            className="group-action-chip primary"
                            disabled={isImporting || importingBggId !== null}
                            onClick={() => handleImportBggGame(item)}
                          >
                            {isImporting ? 'Đang nhập...' : '+ Thêm vào tủ'}
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
