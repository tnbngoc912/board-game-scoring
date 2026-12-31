import { useRouter } from '../i18n/navigation'
import React, { useEffect, useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Header } from '../components/Header'
import { ProtectedScreen } from '../components/auth/ProtectedScreen'
import { GroupCatalogModal } from '../components/group/GroupCatalogModal'
import { GroupInfoCard } from '../components/group/GroupInfoCard'
import { Button } from '../components/ui/Button'
import { SearchBar } from '../components/ui/SearchBar'
import { usePermissions } from '../hooks/usePermissions'
import { useGroupStore } from '../store/groupStore'
import { useAppDataStore } from '../store/appDataStore'
import { getActiveGroupId } from '../api/backendService'
import { useToast } from '../hooks/useToast'
import { Toast } from '../components/Toast'
import { PullToRefresh } from '../components/ui/PullToRefresh'

function formatGameGenres(game) {
  const raw = game.genres || game.category_ids || game.categoryIds || []
  const list = Array.isArray(raw) ? raw : [raw]
  const labels = list
    .map((item) => (typeof item === 'string' ? item : item?.name || item?.label || ''))
    .filter(Boolean)
  return labels.length > 0 ? ` • ${labels.slice(0, 2).join(', ')}` : ''
}

export function GroupGamesShell() {
  const router = useRouter()
  const t = useTranslations('group.gamesShell')
  const { message, visible, show: showToast } = useToast()
  const { boardGame, activeGroup } = usePermissions()
  const activeGroupId = useGroupStore((state) => state.activeGroupId)
  const canCreateBoardGame = boardGame?.canCreate

  const boardGames = useAppDataStore((state) => state.boardGames || [])
  const isLoadingGames = useAppDataStore((state) => state.isLoadingBoardGames)
  const fetchBoardGames = useAppDataStore((state) => state.fetchBoardGames)

  const [searchTerm, setSearchTerm] = useState('')
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false)

  const currentGroupId = activeGroup?.id || activeGroupId

  useEffect(() => {
    const effectiveGroupId = currentGroupId || getActiveGroupId()
    if (!effectiveGroupId) return
    fetchBoardGames({ force: true }).catch(() => {})
  }, [fetchBoardGames, currentGroupId])

  const filteredGames = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return boardGames
    return boardGames.filter((g) =>
      g.name?.toLowerCase().includes(term) ||
      g.vietnamese_name?.toLowerCase().includes(term)
    )
  }, [boardGames, searchTerm])

  return (
    <ProtectedScreen>
      <div className="app-shell screen-account">
        <div className="account-screen has-ptr">
          <Header
            title={t('headerTitle')}
            onBack={() => router.push('/account')}
          />

          <PullToRefresh
            onRefresh={async () => {
              try {
                await fetchBoardGames({ force: true })
                showToast(t('refreshedToast'))
              } catch {
                showToast(t('refreshErrorToast'))
              }
            }}
          >
            <div className="account-content" style={{ paddingBottom: '32px' }}>
              <GroupInfoCard
                group={activeGroup}
                subtitle={t('subtitle', { count: boardGames.length })}
              />

              {canCreateBoardGame ? (
                <div>
                  <Button
                    variant="primary"
                    onClick={() => setIsCatalogModalOpen(true)}
                    style={{ width: '100%' }}
                  >
                    {t('addGameBtn')}
                  </Button>
                </div>
              ) : null}

              <SearchBar
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClear={() => setSearchTerm('')}
                placeholder={t('searchPlaceholder')}
              />

              {isLoadingGames && boardGames.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--color-subtext)' }}>
                  {t('loading')}
                </div>
              ) : filteredGames.length === 0 ? (
                <div className="group-empty-cabinet">
                  <h3>
                    {searchTerm ? t('emptySearchTitle') : t('emptyShelfTitle')}
                  </h3>
                  <p>
                    {searchTerm
                      ? t('emptySearchDesc')
                      : t('emptyShelfDesc')}
                  </p>
                  {canCreateBoardGame && !searchTerm ? (
                    <div className="group-empty-actions">
                      <Button
                        variant="primary"
                        onClick={() => setIsCatalogModalOpen(true)}
                      >
                        {t('emptyAddBtn')}
                      </Button>
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="group-member-list">
                  {filteredGames.map((game) => (
                    <div key={game.id || game._id} className="group-catalog-item group-catalog-item--cabinet">
                      <div className="group-catalog-left group-catalog-left--cabinet">
                        <div className="group-catalog-thumb group-catalog-thumb--cabinet">
                          {game.thumbnail_url || game.thumbnailUrl ? (
                            <img
                              src={game.thumbnail_url || game.thumbnailUrl}
                              alt={game.name}
                            />
                          ) : (
                            game.name?.slice(0, 2).toUpperCase() || 'BG'
                          )}
                        </div>
                        <div className="group-catalog-meta">
                          <div className="group-catalog-title">{game.name}</div>
                          <div className="group-catalog-sub">
                            {t('playersRange', {
                              min: game.min_players || game.minPlayers || 2,
                              max: game.max_players || game.maxPlayers || 6,
                            })}
                            {formatGameGenres(game)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </PullToRefresh>
        </div>

        <GroupCatalogModal
          isOpen={isCatalogModalOpen}
          groupId={currentGroupId}
          existingGames={boardGames}
          onClose={() => setIsCatalogModalOpen(false)}
          onAdded={() => {
            fetchBoardGames({ force: true }).catch(() => {})
            showToast(t('addedToast'))
          }}
          toast={showToast}
        />

        <Toast message={message} visible={visible} />
      </div>
    </ProtectedScreen>
  )
}
