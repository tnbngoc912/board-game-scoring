import React from 'react'
import { Crown } from 'lucide-react'

export function SupporterBadge({ compact = false, label = 'Supporter' }) {
  return (
    <span
      className={`supporter-badge${compact ? ' supporter-badge--compact' : ''}`}
      title="Người ủng hộ dự án HomeBoard"
      aria-label="Supporter"
    >
      <Crown size={compact ? 12 : 13} strokeWidth={2.4} aria-hidden="true" />
      {!compact ? <span>{label}</span> : null}
    </span>
  )
}
