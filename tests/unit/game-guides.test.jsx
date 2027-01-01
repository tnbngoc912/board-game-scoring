import React from 'react'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { getGameGuideBySlug, hasGameGuide, listGameGuideSlugs } from '../../src/data/gameGuides'
import { resolveGameFaqs } from '../../src/app/[locale]/games/[slug]/page'
import { GameDetailClient } from '../../src/app/[locale]/games/[slug]/GameDetailClient'

vi.mock('next/image', () => ({
  default: ({ unoptimized: _u, priority: _p, ...props }) => <img {...props} alt={props.alt || ''} />,
}))

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

describe('gameGuides data layer & GameDetailClient integration', () => {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('tải đủ 10 bài hướng dẫn chuyên sâu với cấu trúc hợp lệ và đạt chiều sâu nội dung', async () => {
    const slugs = listGameGuideSlugs()
    expect(slugs).toHaveLength(10)

    for (const slug of slugs) {
      expect(hasGameGuide(slug)).toBe(true)
      const guide = await getGameGuideBySlug(slug)
      expect(guide).toBeTruthy()
      expect(guide.slug).toBe(slug)
      expect(guide.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Array.isArray(guide.overview) && guide.overview.length >= 2).toBe(true)
      expect(Array.isArray(guide.scoringGuide) && guide.scoringGuide.length >= 4).toBe(true)
      expect(guide.scoringExample?.breakdown?.length).toBeGreaterThanOrEqual(4)
      expect(typeof guide.tieBreaker === 'string' && guide.tieBreaker.length > 30).toBe(true)
      expect(Array.isArray(guide.commonMistakes) && guide.commonMistakes.length >= 4).toBe(true)
      expect(Array.isArray(guide.beginnerTips) && guide.beginnerTips.length >= 4).toBe(true)
      expect(Array.isArray(guide.customFaqs) && guide.customFaqs.length >= 4).toBe(true)
    }
  })

  it('chuẩn hóa slug và trả về null với game chưa có bài hướng dẫn chuyên sâu', async () => {
    expect(hasGameGuide('  AZUL  ')).toBe(true)
    const azul = await getGameGuideBySlug('  AZUL  ')
    expect(azul?.slug).toBe('azul')

    expect(hasGameGuide('unknown-board-game')).toBe(false)
    expect(await getGameGuideBySlug('unknown-board-game')).toBeNull()
  })

  it('ưu tiên customFaqs từ gameGuides và chỉ fallback khi chưa có bài biên tập riêng', async () => {
    const azulGuide = await getGameGuideBySlug('azul')
    const sampleGame = {
      name: 'Azul',
      min_players: 2,
      max_players: 4,
      min_play_time: 30,
      max_play_time: 45,
      scoring_type: 'TOTAL_SCORE_ONLY',
      score_columns: [{ name: 'Tổng', type: 'number' }],
    }

    const customFaqs = resolveGameFaqs(sampleGame, 'Azul', azulGuide)
    expect(customFaqs).toEqual(azulGuide.customFaqs)

    const fallbackFaqs = resolveGameFaqs(sampleGame, 'Azul', null)
    expect(fallbackFaqs.length).toBeGreaterThanOrEqual(2)
    expect(fallbackFaqs[0].question).toContain('Azul')
  })

  it('render bài hướng dẫn chuyên sâu trong GameDetailClient khi có guide', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    )

    const scytheGuide = await getGameGuideBySlug('scythe')
    const sampleGame = {
      slug: 'scythe',
      name: 'Scythe',
      min_players: 1,
      max_players: 7,
      min_play_time: 115,
      max_play_time: 115,
      scoring_type: 'COLUMN_BASED',
      score_columns: [
        { name: 'Tiền', type: 'number' },
        { name: 'Ngôi sao', type: 'number' },
      ],
    }

    render(
      <GameDetailClient
        slug="scythe"
        initialGame={sampleGame}
        guide={scytheGuide}
        faqs={scytheGuide.customFaqs}
      />,
    )

    expect(screen.getByText(/Hướng dẫn tính điểm & chiến thuật Scythe/i)).toBeInTheDocument()
    expect(screen.getByText(/Chi tiết cách tính từng hạng mục điểm/i)).toBeInTheDocument()
    expect(screen.getByText(/Luật phân xử hòa \(Tie-breaker\)/i)).toBeInTheDocument()
    expect(screen.getByText(/Lỗi thường gặp khi tính điểm Scythe/i)).toBeInTheDocument()
    expect(screen.getByText(/Mẹo nhập môn cho người mới chơi/i)).toBeInTheDocument()
    expect(screen.queryByText(/Hướng dẫn nhanh cách chơi/i)).not.toBeInTheDocument()
  })

  it('giữ nguyên khối hướng dẫn nhanh fallback khi game chưa có guide riêng', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {})),
    )

    const sampleGame = {
      slug: 'red7',
      name: 'Red7',
      min_players: 2,
      max_players: 4,
      min_play_time: 10,
      max_play_time: 15,
      scoring_type: 'WINNER_ONLY',
      score_columns: [],
    }

    render(<GameDetailClient slug="red7" initialGame={sampleGame} guide={null} faqs={[]} />)

    expect(screen.getByText(/Hướng dẫn nhanh cách chơi & chấm điểm Red7/i)).toBeInTheDocument()
  })
})
