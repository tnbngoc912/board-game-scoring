'use client'

import React, { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Calculator, Plus, RotateCcw, Trophy, X, ArrowRight } from 'lucide-react'
import '../../styles/components/quick-score-sandbox.css'

const DEFAULT_PLAYERS = ['Minh', 'Lan', 'Huy']
const MAX_PLAYERS = 8

export function QuickScoreSandbox({ game }) {
  const scoringType = game?.scoring_type || 'COLUMN_BASED'
  const numericColumns = useMemo(() => {
    const cols = Array.isArray(game?.score_columns) ? game.score_columns : []
    return cols.filter((col) => (col?.type || 'number') === 'number' && col?.name)
  }, [game])

  const useColumns = scoringType === 'COLUMN_BASED' && numericColumns.length > 0
  const isWinnerOnly = scoringType === 'WINNER_ONLY'

  const tableWrapRef = useRef(null)
  const [players, setPlayers] = useState(() =>
    DEFAULT_PLAYERS.map((name, idx) => ({ id: `p-${idx + 1}`, name })),
  )
  // scores[playerId][colKey] = string
  const [scores, setScores] = useState({})
  const [winnerIds, setWinnerIds] = useState([])

  const handleAddPlayer = () => {
    if (players.length >= MAX_PLAYERS) return
    const nextIdx = players.length + 1
    setPlayers((prev) => [...prev, { id: `p-${Date.now()}-${nextIdx}`, name: `Người chơi ${nextIdx}` }])
    requestAnimationFrame(() => {
      if (tableWrapRef.current) {
        tableWrapRef.current.scrollTo({
          left: tableWrapRef.current.scrollWidth,
          behavior: 'smooth',
        })
      }
    })
  }

  const handleRemovePlayer = (playerId) => {
    if (players.length <= 2) return
    setPlayers((prev) => prev.filter((p) => p.id !== playerId))
    setWinnerIds((prev) => prev.filter((id) => id !== playerId))
  }

  const handleRenamePlayer = (playerId, newName) => {
    setPlayers((prev) => prev.map((p) => (p.id === playerId ? { ...p, name: newName } : p)))
  }

  const handleScoreChange = (playerId, colKey, value) => {
    setScores((prev) => ({
      ...prev,
      [playerId]: {
        ...(prev[playerId] || {}),
        [colKey]: value,
      },
    }))
  }

  const handleToggleWinner = (playerId) => {
    setWinnerIds((prev) =>
      prev.includes(playerId) ? prev.filter((id) => id !== playerId) : [...prev, playerId],
    )
  }

  const handleReset = () => {
    setScores({})
    setWinnerIds([])
  }

  const totals = useMemo(() => {
    const map = {}
    let maxScore = -Infinity
    let hasAnyInput = false

    for (const player of players) {
      const playerScores = scores[player.id] || {}
      let sum = 0
      if (useColumns) {
        for (const col of numericColumns) {
          const key = col.id || col._id || col.name
          const raw = playerScores[key]
          if (raw !== undefined && raw !== '') {
            hasAnyInput = true
            const num = Number(raw)
            if (Number.isFinite(num)) sum += num
          }
        }
      } else {
        const raw = playerScores.total
        if (raw !== undefined && raw !== '') {
          hasAnyInput = true
          const num = Number(raw)
          if (Number.isFinite(num)) sum = num
        }
      }
      map[player.id] = sum
      if (sum > maxScore) maxScore = sum
    }

    return { map, maxScore, hasAnyInput }
  }, [players, scores, useColumns, numericColumns])

  return (
    <section className="qss-card" aria-labelledby="quick-score-sandbox-heading">
      <div className="qss-header">
        <div className="qss-title-wrap">
          <h2 id="quick-score-sandbox-heading" className="qss-title">
            <Calculator size={18} strokeWidth={1.6} aria-hidden="true" />
            <span>Tính điểm thử {game?.name} ngay</span>
          </h2>
          <p className="qss-subtitle">
            Dùng thử trực tiếp không cần đăng nhập — nhập điểm để hệ thống tự cộng tổng và xếp hạng ngay trên trình duyệt.
          </p>
        </div>

        <div className="qss-actions">
          <button
            type="button"
            className="qss-btn"
            onClick={handleAddPlayer}
            disabled={players.length >= MAX_PLAYERS}
          >
            <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Thêm người</span>
          </button>
          <button type="button" className="qss-btn" onClick={handleReset}>
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Đặt lại</span>
          </button>
        </div>
      </div>

      {isWinnerOnly ? (
        <div className="qss-winner-grid">
          {players.map((player) => {
            const isSelected = winnerIds.includes(player.id)
            return (
              <div
                key={player.id}
                className={`qss-winner-card ${isSelected ? 'qss-winner-card--selected' : ''}`}
              >
                <div className="qss-player-head">
                  <input
                    type="text"
                    value={player.name}
                    onChange={(e) => handleRenamePlayer(player.id, e.target.value)}
                    aria-label="Tên người chơi"
                    className="qss-player-input"
                  />
                  {players.length > 2 ? (
                    <button
                      type="button"
                      className="qss-remove-btn"
                      onClick={() => handleRemovePlayer(player.id)}
                      aria-label={`Xóa ${player.name}`}
                    >
                      <X size={14} />
                    </button>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleWinner(player.id)}
                  className={`qss-winner-toggle ${isSelected ? 'qss-winner-toggle--active' : ''}`}
                >
                  <Trophy size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{isSelected ? 'Người chiến thắng' : 'Chọn thắng'}</span>
                </button>
              </div>
            )
          })}
        </div>
      ) : (
        <div ref={tableWrapRef} className="qss-table-wrap">
          <table className="qss-table">
            <thead>
              <tr>
                <th className="qss-col-label">Hạng mục điểm</th>
                {players.map((player) => (
                  <th key={player.id}>
                    <div className="qss-player-head">
                      <input
                        type="text"
                        value={player.name}
                        onChange={(e) => handleRenamePlayer(player.id, e.target.value)}
                        aria-label="Tên người chơi"
                        className="qss-player-input"
                      />
                      {players.length > 2 ? (
                        <button
                          type="button"
                          className="qss-remove-btn"
                          onClick={() => handleRemovePlayer(player.id)}
                          aria-label={`Xóa ${player.name}`}
                        >
                          <X size={14} />
                        </button>
                      ) : null}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {useColumns ? (
                numericColumns.map((col, idx) => {
                  const key = col.id || col._id || col.name || `col-${idx}`
                  return (
                    <tr key={key}>
                      <td className="qss-col-label">{col.name}</td>
                      {players.map((player) => (
                        <td key={player.id}>
                          <input
                            type="number"
                            inputMode="decimal"
                            placeholder="0"
                            value={scores[player.id]?.[key] ?? ''}
                            onChange={(e) => handleScoreChange(player.id, key, e.target.value)}
                            aria-label={`${col.name} của ${player.name}`}
                            className="qss-score-input"
                          />
                        </td>
                      ))}
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td className="qss-col-label">Tổng điểm cuối ván</td>
                  {players.map((player) => (
                    <td key={player.id}>
                      <input
                        type="number"
                        inputMode="decimal"
                        placeholder="0"
                        value={scores[player.id]?.total ?? ''}
                        onChange={(e) => handleScoreChange(player.id, 'total', e.target.value)}
                        aria-label={`Tổng điểm của ${player.name}`}
                        className="qss-score-input"
                      />
                    </td>
                  ))}
                </tr>
              )}
              <tr className="qss-total-row">
                <td className="qss-col-label">Tổng điểm</td>
                {players.map((player) => {
                  const total = totals.map[player.id] ?? 0
                  const isLeader = totals.hasAnyInput && total === totals.maxScore
                  return (
                    <td
                      key={player.id}
                      className={`qss-total-cell ${isLeader ? 'qss-total-cell--leader' : ''}`}
                    >
                      <span>{total}</span>
                      {isLeader ? (
                        <span className="qss-leader-badge">
                          <Trophy size={11} aria-hidden="true" />
                          Dẫn đầu
                        </span>
                      ) : null}
                    </td>
                  )
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <div className="qss-footer">
        <span>Dữ liệu nháp chỉ lưu tạm trên trình duyệt hiện tại.</span>
        <Link href="/login" className="qss-save-link">
          <span>Đăng nhập để lưu lịch sử &amp; bảng xếp hạng nhóm</span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
