import { describe, expect, it } from 'vitest'
import {
  normalizeBoardGame,
  normalizeBoardGameOverview,
  normalizeScoreColumn,
} from '../../../src/store/mappers/boardGameMapper.js'

describe('boardGameMapper', () => {
  it('normalizeScoreColumn chuẩn hóa id, type và weight mặc định', () => {
    expect(normalizeScoreColumn({ _id: 'c1', name: 'Điểm' }, 0)).toEqual({
      id: 'c1',
      name: 'Điểm',
      type: 'number',
      weight: 1,
    })

    expect(normalizeScoreColumn({ name: 'Ghi chú', type: 'text', weight: 2 }, 3)).toEqual({
      id: 'score-4',
      name: 'Ghi chú',
      type: 'text',
      weight: 2,
    })
  })

  it('normalizeBoardGame chuẩn hóa genres, scoringType, categories và factions', () => {
    const result = normalizeBoardGame({
      _id: 'bg-1',
      name: 'Dune: Imperium',
      category_ids: [{ _id: 'cat-1', name: 'Strategy' }],
      scoring_type: 'TOTAL_SCORE_ONLY',
      score_columns: [{ _id: 'col-1', name: 'Tổng điểm' }],
      factions: [{ _id: 'fac-1', name: 'Atreides', iconUrl: '/img/a.png' }],
    })

    expect(result.id).toBe('bg-1')
    expect(result.scoringType).toBe('TOTAL_SCORE_ONLY')
    expect(result.genres).toEqual([{ _id: 'cat-1', name: 'Strategy' }])
    expect(result.categories).toEqual([{ id: 'col-1', name: 'Tổng điểm', type: 'number', weight: 1 }])
    expect(result.factions).toEqual([{ id: 'fac-1', name: 'Atreides', icon_url: '/img/a.png' }])
  })

  it('normalizeBoardGameOverview lọc bỏ người chơi wins = 0 khỏi leaderboard và giữ nguyên rank', () => {
    const overview = normalizeBoardGameOverview({
      _id: 'bg-2',
      name: 'SETI',
      stats: { total_played: 5 },
      leaderboard: [
        { user_id: 'u1', name: 'Luân', win_count: 3 },
        { user_id: 'u2', name: 'Duy', win_count: 0 },
        { user_id: 'u3', name: 'Lâm', wins: 2 },
      ],
      highest_score: 210,
      highest_score_player: { name: 'Luân', score: 210 },
      category_ids: [{ _id: 'cat-1', name: 'Euro' }],
    })

    expect(overview.leaderboard).toHaveLength(2)
    expect(overview.leaderboard[0]).toMatchObject({ name: 'Luân', wins: 3, win_count: 3, rank: 1 })
    expect(overview.leaderboard[1]).toMatchObject({ name: 'Lâm', wins: 2, win_count: 2, rank: 2 })
    expect(overview.highestScore).toBe(210)
    expect(overview.category).toEqual({ _id: 'cat-1', name: 'Euro' })
  })

  it('normalizeBoardGameOverview trả về highestScore = null khi nhóm chưa chơi trận nào (totalPlayed = 0)', () => {
    const overview = normalizeBoardGameOverview({
      _id: 'bg-3',
      name: 'Azul',
      stats: { total_played: 0 },
      highest_score: 99,
      highest_score_player: { name: 'Ngọc', score: 99 },
      category: 'Abstract',
    })

    expect(overview.highestScore).toBeNull()
    expect(overview.highestScorePlayer).toBeNull()
    expect(overview.category).toEqual({ name: 'Abstract' })
  })
})
