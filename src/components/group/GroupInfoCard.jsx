import React from 'react'
import { useTranslations } from 'next-intl'
import { ChevronsUpDown } from 'lucide-react'

export function GroupInfoCard({
  group,
  activeGroups = [],
  roleLabel,
  subtitle,
  onSelectGroup,
  rightAction,
}) {
  const t = useTranslations('group')
  const resolvedRole =
    roleLabel ||
    (group?.my_role === 'OWNER'
      ? t('roles.OWNER')
      : group?.my_role === 'ADMIN'
        ? t('roles.ADMIN')
        : t('roles.MEMBER'))

  const canSwitch = activeGroups.length > 1 && typeof onSelectGroup === 'function'
  const groupName = group?.name || t('infoCard.noGroup')

  return (
    <div className="group-info-card">
      <div className="group-info-main">
        <div className="group-info-name" title={groupName}>
          {groupName}
        </div>
        {group && <span className="group-role-badge">{resolvedRole}</span>}
        {subtitle && (
          <span className="group-info-meta-sub">
            <span className="group-info-meta-dot">•</span>
            {subtitle}
          </span>
        )}
      </div>

      {rightAction ? (
        rightAction
      ) : canSwitch ? (
        <div className="group-switcher-trigger" title={t('infoCard.switchTitle')}>
          <span className="group-switcher-label">{t('infoCard.switchLabel')}</span>
          <ChevronsUpDown size={14} className="group-switcher-icon" />
          <select
            className="group-switcher-native-select"
            value={group?.id || ''}
            onChange={(e) => onSelectGroup(e.target.value)}
            aria-label={t('infoCard.switchAria')}
          >
            {activeGroups.map((g) => (
              <option key={g.id} value={g.id}>
                🎲 {g.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}
    </div>
  )
}
