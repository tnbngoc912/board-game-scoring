import React from 'react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SetupScreen } from '../../../src/components/SetupScreen'
import { useGameStore } from '../../../src/store/gameStore'
import { useAppDataStore } from '../../../src/store/appDataStore'

vi.mock('next/image', () => ({
  default: ({ src, alt, ...rest }) => <img src={src} alt={alt || ''} {...rest} />,
}))

vi.mock('../../../src/hooks/usePermissions', () => ({
  usePermissions: () => ({
    isAdmin: false,
    match: { canCreate: true },
    boardGame: { canCreate: false },
    activeGroup: null,
  }),
}))

vi.mock('../../../src/hooks/useIsStandalone', () => ({
  useIsStandalone: () => false,
}))

vi.mock('../../../src/components/Header', () => ({
  Header: ({ title }) => <header>{title}</header>,
}))

vi.mock('../../../src/components/notifications/NotificationPrompt', () => ({
  NotificationPrompt: () => null,
}))

vi.mock('../../../src/components/group/GroupCatalogModal', () => ({
  GroupCatalogModal: () => null,
}))

vi.mock('../../../src/components/group/QuickCreateGameModal', () => ({
  QuickCreateGameModal: () => null,
}))

const MOCK_USERS = [
  { id: 'u1', name: 'An', avatar_url: '' },
  { id: 'u2', name: 'Binh', avatar_url: '' },
  { id: 'u3', name: 'Chi', avatar_url: '' },
  { id: 'u4', name: 'Dung', avatar_url: '' },
  { id: 'u5', name: 'Em', avatar_url: '' },
]

describe('SetupScreen - giới hạn số người chơi cho game ngoài trang 1', () => {
  const fetchBoardGamesMock = vi.fn().mockResolvedValue([])
  const fetchUsersMock = vi.fn().mockResolvedValue(MOCK_USERS)

  beforeEach(async () => {
    vi.clearAllMocks()
    await useGameStore.getState().resetBoard()
    useAppDataStore.setState({
      boardGames: [
        { id: 'other-game', name: 'Splendor', min_players: 2, max_players: 4 },
      ],
      users: MOCK_USERS,
      isLoadingBoardGames: false,
      isLoadingMoreBoardGames: false,
      boardGamesHasMore: false,
      isLoadingUsers: false,
      fetchBoardGames: fetchBoardGamesMock,
      fetchMoreBoardGames: vi.fn().mockResolvedValue([]),
      fetchUsers: fetchUsersMock,
    })
  })

  it('vẫn chặn đúng maxPlayers (4) cho Dune Uprising dù game không nằm trong boardGames trang 1 và không gọi lại fetchBoardGames ở bước config', () => {
    useGameStore.getState().selectGame({
      id: 'dune-uprising-id',
      name: 'Dune: Imperium – Uprising',
      min_players: 1,
      max_players: 4,
      scoring_type: 'COLUMN_BASED',
      categories: [{ id: 'vp', name: 'Điểm thắng', type: 'number' }],
    })

    render(
      <SetupScreen
        initialStep="config"
        onStart={vi.fn()}
        toast={vi.fn()}
      />
    )

    expect(fetchBoardGamesMock).not.toHaveBeenCalled()
    expect(fetchUsersMock).toHaveBeenCalledTimes(1)

    // Mở màn chọn người chơi
    const openPickerBtn = screen.getByRole('button', { name: /Thêm người chơi/i })
    expect(openPickerBtn).not.toBeDisabled()
    fireEvent.click(openPickerBtn)

    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes).toHaveLength(5)

    // Chọn đủ 4 người chơi
    fireEvent.click(checkboxes[0])
    fireEvent.click(checkboxes[1])
    fireEvent.click(checkboxes[2])
    fireEvent.click(checkboxes[3])

    // Người chơi thứ 5 phải bị disable vì đã đạt maxPlayers = 4
    expect(checkboxes[4]).toBeDisabled()

    // Xác nhận thêm 4 người chơi
    fireEvent.click(screen.getByRole('button', { name: 'Thêm người chơi' }))

    // Quay lại màn config: nút Thêm người chơi phải bị disable khi đã đủ 4/4
    expect(screen.getByRole('button', { name: /Thêm người chơi/i })).toBeDisabled()
  })

  it('lấy maxPlayers từ boardGameOverview khi applyBoardGameOverview được gọi', () => {
    useGameStore.getState().applyBoardGameOverview({
      id: 'dune-uprising-id',
      name: 'Dune: Imperium – Uprising',
      minPlayers: 1,
      maxPlayers: 3,
      scoringType: 'COLUMN_BASED',
      categories: [],
    })

    expect(useGameStore.getState().maxPlayers).toBe(3)
    expect(useGameStore.getState().minPlayers).toBe(1)

    render(
      <SetupScreen
        initialStep="config"
        onStart={vi.fn()}
        toast={vi.fn()}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Thêm người chơi/i }))
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    fireEvent.click(checkboxes[1])
    fireEvent.click(checkboxes[2])

    expect(checkboxes[3]).toBeDisabled()
    expect(checkboxes[4]).toBeDisabled()
  })

  it('gắn class game-card-genres cho dòng thể loại ở màn Home để cắt 1 hàng với dấu ba chấm', () => {
    useAppDataStore.setState({
      boardGames: [
        {
          id: 'many-genres-game',
          name: 'Terraforming Mars',
          min_players: 1,
          max_players: 5,
          category_ids: [
            { _id: 'c1', name: 'Chiến thuật' },
            { _id: 'c2', name: 'Quản lý tài nguyên' },
            { _id: 'c3', name: 'Khoa học viễn tưởng' },
            { _id: 'c4', name: 'Xây dựng động cơ' },
          ],
        },
      ],
    })

    render(
      <SetupScreen
        initialStep="games"
        onStart={vi.fn()}
        toast={vi.fn()}
      />
    )

    const genreText = screen.getByText('Chiến thuật, Quản lý tài nguyên, Khoa học viễn tưởng, Xây dựng động cơ')
    expect(genreText).toHaveClass('game-card-genres')
  })
})
