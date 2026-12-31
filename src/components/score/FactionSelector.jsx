import React from 'react'
import { useTranslations } from 'next-intl'
import { Select } from '../ui/Select'
import '../../styles/components/faction-selector.css'

export function FactionSelector({
  players = [],
  factions = [],
  playerFactions = {},
  onFactionChange,
}) {
  const t = useTranslations('game.factions')

  if (!factions || factions.length === 0 || !players || players.length === 0) {
    return null
  }

  return (
    <section className="faction-selector-card" aria-label={t('selectorAria')}>
      <div className="faction-selector-header">
        <div className="faction-selector-title-wrap">
          <h3 className="faction-selector-title">{t('selectorTitle')}</h3>
          <span className="faction-selector-badge">{t('requiredBadge')}</span>
        </div>
      </div>
      <p className="faction-selector-desc">
        {t('selectorDesc')}
      </p>

      <div className="faction-selector-list">
        {players.map((player) => {
          const currentFactionId = playerFactions[player.id] || ''

          const takenFactionIds = new Set(
            players
              .filter((other) => other.id !== player.id && playerFactions[other.id])
              .map((other) => playerFactions[other.id])
          )

          const options = [
            { value: '', label: t('placeholder') },
            ...factions.map((f) => {
              const isTaken = takenFactionIds.has(f.id)
              return {
                value: f.id,
                label: isTaken ? t('takenSuffix', { name: f.name }) : f.name,
                disabled: isTaken,
              }
            }),
          ]

          return (
            <div key={player.id} className="faction-selector-item">
              <span className="faction-selector-player-name" title={player.name}>
                {player.name}
              </span>

              <div className="faction-selector-control">
                <Select
                  value={currentFactionId}
                  options={options}
                  placeholder={t('placeholder')}
                  searchable={factions.length > 5}
                  searchPlaceholder={t('searchPlaceholder')}
                  onChange={(val) => onFactionChange && onFactionChange(player.id, val)}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
