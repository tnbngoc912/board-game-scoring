import React, { useMemo } from 'react'
import { useTranslations } from 'next-intl'
import '../../styles/components/match-factions-list.css'

export function MatchFactionsList({ players = [], factions = [] }) {
  const t = useTranslations('game.factions')
  const factionsMap = useMemo(() => {
    const map = new Map()
    ;(factions || []).forEach((f) => {
      if (f && f.id) map.set(f.id, f.name || f.id)
    })
    return map
  }, [factions])

  const playersWithFaction = useMemo(() => {
    return (players || []).filter((p) => Boolean(p.faction_id))
  }, [players])

  if (playersWithFaction.length === 0) {
    return null
  }

  return (
    <section className="match-factions-card" aria-label={t('listAria')}>
      <div className="match-factions-header">
        <h3 className="match-factions-title">{t('listTitle')}</h3>
      </div>
      <div className="match-factions-grid">
        {playersWithFaction.map((player) => {
          const factionName = factionsMap.get(player.faction_id) || player.faction_id
          return (
            <div key={player.id} className="match-factions-item">
              <span className="match-factions-player-name" title={player.name}>
                {player.name}
              </span>
              <span className="match-factions-badge" title={factionName}>
                {factionName}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
