import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  RandomWheelClient,
  normalizeGameItem,
  normalizeInitialGames,
  unwrapGamesArray,
} from '../../src/app/[locale]/random/RandomWheelClient'

vi.mock('next/image', () => ({
  default: ({ alt = '', src = '', unoptimized: _u, priority: _p, ...props }) => (
    <img alt={alt} src={String(src)} {...props} />
  ),
}))

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => (
    <a href={typeof href === 'string' ? href : '#'} {...props}>
      {children}
    </a>
  ),
}))

describe('RandomWheelClient SSR helpers', () => {
  it('unwraps games arrays from supported API payload shapes', () => {
    expect(unwrapGamesArray([{ name: 'Catan' }])).toEqual([{ name: 'Catan' }])
    expect(unwrapGamesArray({ data: { results: [{ name: 'Azul' }] } })).toEqual([{ name: 'Azul' }])
    expect(unwrapGamesArray({ data: [{ name: 'Splendor' }] })).toEqual([{ name: 'Splendor' }])
    expect(unwrapGamesArray(null)).toEqual([])
  })

  it('normalizes raw game items and filters out blank names', () => {
    const normalized = normalizeInitialGames([
      {
        _id: 'g1',
        name: '  Catan  ',
        slug: 'catan',
        thumbnail_url: 'https://cdn.homeboard.fun/catan.jpg',
        min_players: 3,
        max_players: 4,
        min_play_time: 60,
        max_play_time: 90,
      },
      {
        id: 'g2',
        name: '   ',
        slug: 'empty',
      },
      {
        name: 'Azul',
        minPlayers: 2,
        maxPlayers: 4,
      },
    ])

    expect(normalized).toEqual([
      {
        id: 'g1',
        name: 'Catan',
        slug: 'catan',
        thumbnailUrl: 'https://cdn.homeboard.fun/catan.jpg',
        minPlayers: 3,
        maxPlayers: 4,
        minPlayTime: 60,
        maxPlayTime: 90,
        isCustom: false,
      },
      {
        id: 'game-2',
        name: 'Azul',
        slug: '',
        thumbnailUrl: '',
        minPlayers: 2,
        maxPlayers: 4,
        minPlayTime: null,
        maxPlayTime: null,
        isCustom: false,
      },
    ])
  })

  it('handles non-array initialGames safely', () => {
    expect(normalizeInitialGames(null)).toEqual([])
    expect(normalizeInitialGames(undefined)).toEqual([])
    expect(normalizeGameItem({ slug: 'splendor', name: 'Splendor' }, 0).id).toBe('splendor')
  })
})

describe('RandomWheelClient SSR hydration & fallback', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  })

  afterEach(() => {
    global.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('renders initialGames immediately and keeps SSR games if client fetch fails', async () => {
    const mockFetch = vi.fn().mockRejectedValue(new Error('Network error'))
    global.fetch = mockFetch

    const initialGames = [
      { _id: '1', name: 'Catan', slug: 'catan', min_players: 3, max_players: 4 },
      { _id: '2', name: 'Azul', slug: 'azul', min_players: 2, max_players: 4 },
    ]

    render(<RandomWheelClient initialGames={initialGames} />)

    expect(screen.getByText('Catan')).toBeInTheDocument()
    expect(screen.getByText('Azul')).toBeInTheDocument()
    expect(screen.queryByText('Đang tải danh sách BoardGame...')).not.toBeInTheDocument()

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        '/api/v1/public/games?limit=50',
        expect.objectContaining({ signal: expect.any(AbortSignal) })
      )
    })

    expect(screen.getByText('Catan')).toBeInTheDocument()
    expect(screen.getByText('Azul')).toBeInTheDocument()
    expect(
      screen.queryByText(/Không thể tải danh sách BoardGame/i)
    ).not.toBeInTheDocument()
  })

  it('shows error state when initialGames is empty and client fetch fails', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network error'))

    render(<RandomWheelClient initialGames={[]} />)

    await waitFor(() => {
      expect(
        screen.getByText(
          'Không thể tải danh sách BoardGame. Bạn vẫn có thể tự thêm tên game ở ô bên dưới.'
        )
      ).toBeInTheDocument()
    })
  })
})
