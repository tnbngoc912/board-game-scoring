import React from 'react'
import { useTranslations } from 'next-intl'
import { Select } from './ui/Select'
import { Button } from './ui/Button'

export function HistoryFilterPanel({
  selectedGameName,
  setSelectedGameName,
  gameOptions,
  selectedPlayerName,
  setSelectedPlayerName,
  playerOptions,
  myMatchesOnly,
  setMyMatchesOnly,
  onClear,
  isOpen,
}) {
  const t = useTranslations('history.filter')

  const gameSelectOptions = [
    { value: '', label: t('all') },
    ...gameOptions.map((name) => ({ value: name, label: name })),
  ]

  const playerSelectOptions = [
    { value: '', label: t('all') },
    ...playerOptions.map((name) => ({ value: name, label: name })),
  ]

  const isClearDisabled = !selectedGameName && !selectedPlayerName && !myMatchesOnly

  return (
    <div className={`filter-panel history-filter-panel ${isOpen ? 'open' : ''}`}>
      <div className="filter-panel-inner">
        <div className="filter-field">
          <span>{t('gameLabel')}</span>
          <Select
            value={selectedGameName}
            onChange={setSelectedGameName}
            options={gameSelectOptions}
            searchable={true}
            searchPlaceholder={t('gameSearchPlaceholder')}
          />
        </div>

        <div className="history-filter-row">
          <div className="filter-field history-player-field">
            <span>{t('playerLabel')}</span>
            <Select
              value={selectedPlayerName}
              onChange={setSelectedPlayerName}
              options={playerSelectOptions}
              searchable={true}
              searchPlaceholder={t('playerSearchPlaceholder')}
            />
          </div>

          <div className="filter-field history-toggle-field">
            <span>{t('myMatchesLabel')}</span>
            <label className="toggle-switch" aria-label={t('myMatchesAria')}>
              <input
                type="checkbox"
                checked={myMatchesOnly}
                onChange={(e) => setMyMatchesOnly(e.target.checked)}
              />
              <span className="toggle-slider" />
            </label>
          </div>
        </div>

        <Button
          variant="primary"
          className="history-clear-filter-btn"
          onClick={onClear}
          disabled={isClearDisabled}
        >
          {t('clear')}
        </Button>
      </div>
    </div>
  )
}
