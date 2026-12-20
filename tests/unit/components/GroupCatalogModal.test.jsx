import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import { GroupCatalogModal } from '../../../src/components/group/GroupCatalogModal'

vi.mock('next/image', () => ({
  default: ({ priority, ...props }) => <img {...props} alt={props.alt || ''} />,
}))

vi.mock('../../../src/api/backendService', () => ({
  getBoardGames: vi.fn(),
  addBoardGameToGroup: vi.fn(),
  searchBggBoardGames: vi.fn(),
  importBggBoardGameToGroup: vi.fn(),
}))

import {
  getBoardGames,
  addBoardGameToGroup,
  searchBggBoardGames,
  importBggBoardGameToGroup,
} from '../../../src/api/backendService'

describe('GroupCatalogModal', () => {
  const originalVisualViewport = window.visualViewport
  const originalInnerHeight = window.innerHeight
  const originalInnerWidth = window.innerWidth

  beforeEach(() => {
    vi.clearAllMocks()
    getBoardGames.mockResolvedValue({
      items: [
        {
          id: 'g1',
          name: 'Catan',
          min_players: 3,
          max_players: 4,
          min_play_time: 60,
          max_play_time: 120,
        },
      ],
    })
    addBoardGameToGroup.mockResolvedValue({ ok: true })
    searchBggBoardGames.mockResolvedValue([
      {
        bgg_id: 13,
        name: 'CATAN',
        year_published: 1995,
        min_players: 3,
        max_players: 4,
        min_play_time: 60,
        max_play_time: 120,
      },
    ])
    importBggBoardGameToGroup.mockResolvedValue({ id: 'g-bgg-13', name: 'CATAN' })
  })

  afterEach(() => {
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      writable: true,
      value: originalVisualViewport,
    })
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      writable: true,
      value: originalInnerHeight,
    })
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    })
  })

  it('đồng bộ chiều cao với visualViewport và ẩn footer khi bàn phím mobile bật lên', async () => {
    const listeners = {}
    const mockVv = {
      height: 800,
      offsetTop: 0,
      addEventListener: vi.fn((event, cb) => {
        listeners[event] = cb
      }),
      removeEventListener: vi.fn(),
    }

    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: mockVv })

    render(
      <GroupCatalogModal
        isOpen
        groupId="grp-1"
        existingGames={[]}
        onClose={vi.fn()}
        onAdded={vi.fn()}
        toast={vi.fn()}
      />
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveStyle({ height: '800px', top: '0px' })
    expect(screen.getByText('Chọn "+ Thêm" để đưa game vào tủ')).toBeInTheDocument()

    // Giả lập bàn phím ảo iOS bật lên: visualViewport thu hẹp còn 440px và offsetTop dịch 20px
    mockVv.height = 440
    mockVv.offsetTop = 20
    act(() => {
      listeners.resize?.()
    })

    expect(dialog).toHaveStyle({ height: '440px', top: '20px' })
    expect(screen.queryByText('Chọn "+ Thêm" để đưa game vào tủ')).not.toBeInTheDocument()
  })

  it('thêm game từ thư viện mẫu, cập nhật bộ đếm và đổi sang trạng thái Đã có', async () => {
    const onAdded = vi.fn()
    const toast = vi.fn()

    render(
      <GroupCatalogModal
        isOpen
        groupId="grp-1"
        existingGames={[]}
        onClose={vi.fn()}
        onAdded={onAdded}
        toast={toast}
      />
    )

    const addBtn = await screen.findByRole('button', { name: /Thêm/i })
    fireEvent.click(addBtn)

    await waitFor(() => {
      expect(addBoardGameToGroup).toHaveBeenCalledWith('grp-1', 'g1')
    })

    expect(await screen.findByText('Đã có')).toBeInTheDocument()
    expect(screen.getByText('+1 vừa thêm')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Xong (1)' })).toBeInTheDocument()
    expect(onAdded).toHaveBeenCalledTimes(1)
  })

  it('chuyển sang tab BoardGameGeek sẽ tự tìm theo từ khóa sẵn có và nhập game thành công', async () => {
    const onAdded = vi.fn()

    render(
      <GroupCatalogModal
        isOpen
        groupId="grp-1"
        existingGames={[]}
        onClose={vi.fn()}
        onAdded={onAdded}
        toast={vi.fn()}
      />
    )

    const searchInput = screen.getByRole('searchbox', { name: 'Tìm kiếm board game' })
    fireEvent.change(searchInput, { target: { value: 'Catan' } })

    const bggTab = screen.getByRole('tab', { name: 'BoardGameGeek' })
    fireEvent.click(bggTab)

    await waitFor(
      () => {
        expect(searchBggBoardGames).toHaveBeenCalledWith('grp-1', 'Catan', 10)
      },
      { timeout: 1500 }
    )

    expect(await screen.findByText('CATAN')).toBeInTheDocument()
    expect(screen.getByText('(1995)')).toBeInTheDocument()

    const importBtn = screen.getByRole('button', { name: /Thêm/i })
    fireEvent.click(importBtn)

    await waitFor(() => {
      expect(importBggBoardGameToGroup).toHaveBeenCalledWith('grp-1', 13)
    })

    expect(await screen.findByText('Đã có')).toBeInTheDocument()
    expect(screen.getByText('+1 vừa thêm')).toBeInTheDocument()
    expect(onAdded).toHaveBeenCalledTimes(1)
  })

  it('hiển thị nút chuyển sang BGG khi thư viện mẫu không tìm thấy kết quả', async () => {
    getBoardGames.mockResolvedValue({ items: [] })

    render(
      <GroupCatalogModal
        isOpen
        groupId="grp-1"
        existingGames={[]}
        onClose={vi.fn()}
        onAdded={vi.fn()}
        toast={vi.fn()}
      />
    )

    const searchInput = screen.getByRole('searchbox', { name: 'Tìm kiếm board game' })
    fireEvent.change(searchInput, { target: { value: 'Wingspan' } })

    const fallbackBtn = await screen.findByRole('button', {
      name: 'Tìm "Wingspan" trên BGG',
    })
    fireEvent.click(fallbackBtn)

    await waitFor(() => {
      expect(searchBggBoardGames).toHaveBeenCalledWith('grp-1', 'Wingspan', 10)
    })
  })

  it('tự động tải 10 game BGG khi chưa nhập từ khóa và debounce khi gõ liên tiếp', async () => {
    render(
      <GroupCatalogModal
        isOpen
        groupId="grp-1"
        existingGames={[]}
        onClose={vi.fn()}
        onAdded={vi.fn()}
        toast={vi.fn()}
      />
    )

    // Mở tab BGG khi chưa nhập từ khóa -> gọi load 10 game thịnh hành
    fireEvent.click(screen.getByRole('tab', { name: 'BoardGameGeek' }))

    await waitFor(() => {
      expect(searchBggBoardGames).toHaveBeenCalledWith('grp-1', '', 10)
    })

    searchBggBoardGames.mockClear()

    // Gõ liên tiếp nhiều ký tự -> debounce 550ms chỉ gọi API 1 lần cho từ khóa cuối
    const searchInput = screen.getByRole('searchbox', { name: 'Tìm kiếm board game' })
    fireEvent.change(searchInput, { target: { value: 'Ca' } })
    fireEvent.change(searchInput, { target: { value: 'Cat' } })
    fireEvent.change(searchInput, { target: { value: 'Catan' } })

    expect(searchBggBoardGames).not.toHaveBeenCalled()

    await waitFor(
      () => {
        expect(searchBggBoardGames).toHaveBeenCalledTimes(1)
        expect(searchBggBoardGames).toHaveBeenCalledWith('grp-1', 'Catan', 10)
      },
      { timeout: 1500 }
    )
  })
})
