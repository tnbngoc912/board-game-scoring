'use client'

import { Link } from '../../i18n/navigation'
import React, { useMemo, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Calculator, Download, Plus, RotateCcw, Trophy, X, ArrowRight } from 'lucide-react'
import '../../styles/components/quick-score-sandbox.css'

const DEFAULT_PLAYERS = ['Minh', 'Lan', 'Huy']
const MAX_PLAYERS = 8

export function QuickScoreSandbox({ game }) {
  const t = useTranslations('game.sandbox')
  const scoringType = game?.scoring_type || 'COLUMN_BASED'
  const numericColumns = useMemo(() => {
    const cols = Array.isArray(game?.score_columns) ? game.score_columns : []
    return cols.filter((col) => (col?.type || 'number') === 'number' && col?.name)
  }, [game])

  const useColumns = scoringType === 'COLUMN_BASED' && numericColumns.length > 0
  const isWinnerOnly = scoringType === 'WINNER_ONLY'

  const tableWrapRef = useRef(null)
  const exportAreaRef = useRef(null)
  const [players, setPlayers] = useState(() =>
    DEFAULT_PLAYERS.map((name, idx) => ({ id: `p-${idx + 1}`, name })),
  )
  // scores[playerId][colKey] = string
  const [scores, setScores] = useState({})
  const [winnerIds, setWinnerIds] = useState([])
  const [isExporting, setIsExporting] = useState(false)

  const handleAddPlayer = () => {
    if (players.length >= MAX_PLAYERS) return
    const nextIdx = players.length + 1
    setPlayers((prev) => [...prev, { id: `p-${Date.now()}-${nextIdx}`, name: t('playerDefaultName', { index: nextIdx }) }])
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

  const handleExportImage = async () => {
    if (isExporting) return

    let wrapper = null
    try {
      setIsExporting(true)
      const { toPng } = await import('html-to-image')

      const cardWidth = isWinnerOnly
        ? Math.max(480, Math.min(720, players.length * 165 + 48))
        : Math.max(520, 210 + players.length * 108)

      wrapper = document.createElement('div')
      Object.assign(wrapper.style, {
        position: 'fixed',
        left: '-10000px',
        top: '0',
        pointerEvents: 'none',
        zIndex: '-1',
      })

      const host = document.createElement('div')
      Object.assign(host.style, {
        position: 'static',
        width: `${cardWidth}px`,
        padding: '24px',
        boxSizing: 'border-box',
        background: '#F7F3EC',
        color: '#241C16',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      })

      const card = document.createElement('div')
      Object.assign(card.style, {
        background: '#FFFDF9',
        border: '1px solid rgba(36, 28, 22, 0.12)',
        borderRadius: '14px',
        padding: '20px',
        boxShadow: '0 4px 16px rgba(36, 28, 22, 0.06)',
      })

      // Header
      const header = document.createElement('div')
      Object.assign(header.style, {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '14px',
        paddingBottom: '12px',
        borderBottom: '1px solid rgba(36, 28, 22, 0.09)',
      })

      const titleWrap = document.createElement('div')
      const titleEl = document.createElement('div')
      titleEl.textContent = game?.name || 'Board Game'
      Object.assign(titleEl.style, {
        fontSize: '18px',
        fontWeight: '700',
        color: '#241C16',
        lineHeight: '1.25',
      })
      const subEl = document.createElement('div')
      subEl.textContent = t('exportSub', { count: players.length })
      Object.assign(subEl.style, {
        fontSize: '12px',
        color: '#84766A',
        marginTop: '3px',
      })
      titleWrap.append(titleEl, subEl)

      const brandEl = document.createElement('div')
      brandEl.textContent = 'HomeBoard · homeboard.fun'
      Object.assign(brandEl.style, {
        fontSize: '12px',
        fontWeight: '600',
        color: '#8B633F',
        whiteSpace: 'nowrap',
      })
      header.append(titleWrap, brandEl)
      card.append(header)

      if (isWinnerOnly) {
        const grid = document.createElement('div')
        Object.assign(grid.style, {
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '10px',
        })
        for (const player of players) {
          const isWin = winnerIds.includes(player.id)
          const item = document.createElement('div')
          Object.assign(item.style, {
            padding: '12px',
            borderRadius: '10px',
            border: isWin ? '1.5px solid #8B633F' : '1px solid rgba(36, 28, 22, 0.1)',
            background: isWin ? '#F3EAE0' : '#FFFFFF',
            textAlign: 'center',
          })
          const pName = document.createElement('div')
          pName.textContent = player.name || t('playerFallbackName')
          Object.assign(pName.style, { fontSize: '14px', fontWeight: '600', color: '#241C16' })
          const pBadge = document.createElement('div')
          pBadge.textContent = isWin ? t('exportWinner') : t('exportParticipant')
          Object.assign(pBadge.style, {
            marginTop: '6px',
            fontSize: '12px',
            fontWeight: isWin ? '700' : '500',
            color: isWin ? '#745132' : '#84766A',
          })
          item.append(pName, pBadge)
          grid.append(item)
        }
        card.append(grid)
      } else {
        const table = document.createElement('table')
        Object.assign(table.style, {
          width: '100%',
          borderCollapse: 'separate',
          borderSpacing: '0',
          border: '1px solid rgba(36, 28, 22, 0.1)',
          borderRadius: '10px',
          overflow: 'hidden',
          fontSize: '13px',
        })

        const thead = document.createElement('thead')
        const headRow = document.createElement('tr')
        const firstTh = document.createElement('th')
        firstTh.textContent = t('categoryHeader')
        Object.assign(firstTh.style, {
          padding: '10px 12px',
          textAlign: 'left',
          background: '#F1EBE0',
          color: '#5C5046',
          fontWeight: '600',
          borderBottom: '1px solid rgba(36, 28, 22, 0.1)',
        })
        headRow.append(firstTh)

        for (const player of players) {
          const th = document.createElement('th')
          const isLeader = totals.hasAnyInput && (totals.map[player.id] ?? 0) === totals.maxScore
          th.textContent = isLeader ? `🏆 ${player.name || t('playerFallbackName')}` : player.name || t('playerFallbackName')
          Object.assign(th.style, {
            padding: '10px 10px',
            textAlign: 'center',
            background: '#F1EBE0',
            color: isLeader ? '#745132' : '#241C16',
            fontWeight: '700',
            borderBottom: '1px solid rgba(36, 28, 22, 0.1)',
            borderLeft: '1px solid rgba(36, 28, 22, 0.07)',
          })
          headRow.append(th)
        }
        thead.append(headRow)
        table.append(thead)

        const tbody = document.createElement('tbody')
        const rowDefs = useColumns
          ? numericColumns.map((col, idx) => ({
              key: col.id || col._id || col.name || `col-${idx}`,
              label: col.name,
            }))
          : [{ key: 'total', label: t('finalTotalRow') }]

        rowDefs.forEach((rowDef, rIdx) => {
          const tr = document.createElement('tr')
          const rowBg = rIdx % 2 === 1 ? '#FAF6EE' : '#FFFFFF'
          const labelTd = document.createElement('td')
          labelTd.textContent = rowDef.label
          Object.assign(labelTd.style, {
            padding: '9px 12px',
            background: rowBg,
            color: '#241C16',
            fontWeight: '500',
            borderBottom: '1px solid rgba(36, 28, 22, 0.07)',
          })
          tr.append(labelTd)

          for (const player of players) {
            const valRaw = scores[player.id]?.[rowDef.key]
            const td = document.createElement('td')
            td.textContent = valRaw !== undefined && valRaw !== '' ? String(valRaw) : '0'
            Object.assign(td.style, {
              padding: '9px 10px',
              textAlign: 'center',
              background: rowBg,
              color: valRaw !== undefined && valRaw !== '' ? '#241C16' : '#84766A',
              fontWeight: '600',
              fontVariantNumeric: 'tabular-nums',
              borderBottom: '1px solid rgba(36, 28, 22, 0.07)',
              borderLeft: '1px solid rgba(36, 28, 22, 0.06)',
            })
            tr.append(td)
          }
          tbody.append(tr)
        })

        // Dòng tổng điểm
        const totalTr = document.createElement('tr')
        const totalLabelTd = document.createElement('td')
        totalLabelTd.textContent = t('totalRow')
        Object.assign(totalLabelTd.style, {
          padding: '11px 12px',
          background: '#F3EAE0',
          color: '#241C16',
          fontWeight: '700',
          fontSize: '14px',
        })
        totalTr.append(totalLabelTd)

        for (const player of players) {
          const total = totals.map[player.id] ?? 0
          const isLeader = totals.hasAnyInput && total === totals.maxScore
          const td = document.createElement('td')
          td.textContent = String(total)
          Object.assign(td.style, {
            padding: '11px 10px',
            textAlign: 'center',
            background: '#F3EAE0',
            color: isLeader ? '#745132' : '#241C16',
            fontWeight: '800',
            fontSize: '15px',
            fontVariantNumeric: 'tabular-nums',
            borderLeft: '1px solid rgba(36, 28, 22, 0.08)',
          })
          totalTr.append(td)
        }
        tbody.append(totalTr)
        table.append(tbody)
        card.append(table)
      }

      host.append(card)
      wrapper.append(host)
      document.body.append(wrapper)

      const dataUrl = await toPng(host, {
        backgroundColor: '#F7F3EC',
        pixelRatio: 2,
        cacheBust: true,
        width: host.offsetWidth,
        height: host.offsetHeight,
        style: {
          position: 'static',
          left: '0',
          top: '0',
          margin: '0',
        },
      })

      const safeSlug = String(game?.slug || game?.name || 'board-game')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

      const link = document.createElement('a')
      link.download = `bang-diem-${safeSlug || 'homeboard'}.png`
      link.href = dataUrl
      link.click()
    } catch {
      // Bỏ qua lỗi xuất ảnh nếu trình duyệt chặn
    } finally {
      if (wrapper && wrapper.parentNode) {
        wrapper.parentNode.removeChild(wrapper)
      }
      setIsExporting(false)
    }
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
            <span>{t('heading', { name: game?.name || 'Board Game' })}</span>
          </h2>
          <p className="qss-subtitle">
            {t('subtitle')}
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
            <span>{t('addPlayer')}</span>
          </button>
          <button type="button" className="qss-btn" onClick={handleReset}>
            <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t('reset')}</span>
          </button>
          <button
            type="button"
            className="qss-btn qss-btn--primary"
            onClick={handleExportImage}
            disabled={isExporting}
          >
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{isExporting ? t('exporting') : t('exportImage')}</span>
          </button>
        </div>
      </div>

      <div ref={exportAreaRef} className="qss-export-area">
        <div className="qss-export-head">
          <span className="qss-export-game">{game?.name}</span>
          <span className="qss-export-brand">HomeBoard · homeboard.fun</span>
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
                    aria-label={t('playerNameAria')}
                    className="qss-player-input"
                  />
                  {players.length > 2 ? (
                    <button
                      type="button"
                      className="qss-remove-btn"
                      onClick={() => handleRemovePlayer(player.id)}
                      aria-label={t('removePlayerAria', { name: player.name })}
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
                  <span>{isSelected ? t('winnerSelected') : t('chooseWinner')}</span>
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
                <th className="qss-col-label">{t('categoryHeader')}</th>
                {players.map((player) => (
                  <th key={player.id}>
                    <div className="qss-player-head">
                      <input
                        type="text"
                        value={player.name}
                        onChange={(e) => handleRenamePlayer(player.id, e.target.value)}
                        aria-label={t('playerNameAria')}
                        className="qss-player-input"
                      />
                      {players.length > 2 ? (
                        <button
                          type="button"
                          className="qss-remove-btn"
                          data-export-ignore="true"
                          onClick={() => handleRemovePlayer(player.id)}
                          aria-label={t('removePlayerAria', { name: player.name })}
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
                            aria-label={t('scoreInputAria', { column: col.name, player: player.name })}
                            className="qss-score-input"
                          />
                        </td>
                      ))}
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td className="qss-col-label">{t('finalTotalRow')}</td>
                  {players.map((player) => (
                    <td key={player.id}>
                      <input
                        type="number"
                        inputMode="decimal"
                        placeholder="0"
                        value={scores[player.id]?.total ?? ''}
                        onChange={(e) => handleScoreChange(player.id, 'total', e.target.value)}
                        aria-label={t('totalInputAria', { player: player.name })}
                        className="qss-score-input"
                      />
                    </td>
                  ))}
                </tr>
              )}
              <tr className="qss-total-row">
                <td className="qss-col-label">{t('totalRow')}</td>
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
                          {t('leaderBadge')}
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
      </div>

      <div className="qss-footer">
        <span>{t('footerNote')}</span>
        <Link href="/login" className="qss-save-link">
          <span>{t('footerCta')}</span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
