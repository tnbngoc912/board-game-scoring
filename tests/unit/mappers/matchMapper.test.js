import { describe, expect, it } from 'vitest'
import { formatPlayedAt, normalizeMatch } from '../../../src/store/mappers/matchMapper.js'

describe('matchMapper', () => {
  it('formatPlayedAt trả về chuỗi rỗng cho giá trị không hợp lệ và định dạng đúng cho ISO date', () => {
    expect(formatPlayedAt(null)).toBe('')
    expect(formatPlayedAt('not-a-date')).toBe('')
    expect(formatPlayedAt('2026-12-06T08:00:00.000Z')).toMatch(/^\d{2}:\d{2} - \d{2}\/\d{2}\/\d{4}$/)
  })

  it('normalizeMatch nhận diện đúng winner, factions, scoringType và danh sách người chơi', () => {
    const normalized = normalizeMatch({
      _id: 'm-1',
      board_game_id: 'bg-1',
      board_game_name: 'Dune: Imperium – Uprising',
      scoring_type: 'TOTAL_SCORE_ONLY',
      play_date: '2026-12-06T08:13:00.000Z',
      description: 'Trận kịch tính',
      players: [
        { user_id: 'u1', name: 'Luân', total_score: 12, rank: 1, is_winner: true, faction_id: 'f1' },
        { user_id: 'u2', name: 'Lâm', total_score: 10, rank: 2, is_winner: false, faction_id: 'f2' },
      ],
    })

    expect(normalized.id).toBe('m-1')
    expect(normalized.gameName).toBe('Dune: Imperium – Uprising')
    expect(normalized.scoringType).toBe('TOTAL_SCORE_ONLY')
    expect(normalized.winner).toEqual({ id: 'u1', name: 'Luân', total: 12 })
    expect(normalized.players).toHaveLength(2)
    expect(normalized.players[0]).toMatchObject({ id: 'u1', name: 'Luân', total: 12, rank: 1, faction_id: 'f1' })
  })
})
