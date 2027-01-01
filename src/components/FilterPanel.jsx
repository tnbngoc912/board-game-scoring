import React from 'react'
import { useTranslations } from 'next-intl'
import { Select } from './ui/Select'
import { Button } from './ui/Button'

export function FilterPanel({ playerCountFilter, setPlayerCountFilter, isOpen }) {
  const t = useTranslations('home.setup')

  const handleClear = () => {
    setPlayerCountFilter('')
  }

  const options = [
    { value: '', label: t('filterAll') },
    ...[1, 2, 3, 4, 5, 6, 7, 8].map((count) => ({
      value: String(count),
      label: t('filterNPlayers', { count }),
    })),
  ]

  return (
    <div className={`filter-panel ${isOpen ? 'open' : ''}`}>
      <div className="filter-panel-inner">
        <div className="filter-field">
          <span>{t('filterPlayerCountLabel')}</span>
          <Select
            value={playerCountFilter}
            onChange={setPlayerCountFilter}
            options={options}
          />
        </div>
        <Button
          variant="primary"
          onClick={handleClear}
          disabled={!playerCountFilter}
        >
          {t('clearFilter')}
        </Button>
      </div>
    </div>
  )
}

