import React from 'react'
import { useTranslations } from 'next-intl'

export function GroupHeaderBar({
  activeGroups = [],
  activeGroup,
  canManageGroup,
  canCreateBoardGame,
  pendingMemberCount = 0,
  onSelectGroup,
  onOpenOnboardingModal,
  onOpenMembersModal,
  onOpenCatalogModal,
  onOpenQuickCreateModal,
}) {
  const t = useTranslations('group')
  if (!activeGroup) return null

  const roleLabel =
    activeGroup.my_role === 'OWNER'
      ? t('roles.OWNER')
      : activeGroup.my_role === 'ADMIN'
        ? t('roles.ADMIN')
        : t('roles.MEMBER')

  return (
    <section className="group-header-bar" aria-label={t('headerBar.ariaLabel')}>
      <div className="group-switcher-left">
        <select
          className="group-switcher-select"
          aria-label={t('headerBar.switchAria')}
          value={activeGroup.id}
          onChange={(e) => {
            if (e.target.value === '__ADD_GROUP__') {
              onOpenOnboardingModal?.()
              return
            }
            onSelectGroup?.(e.target.value)
          }}
        >
          {activeGroups.map((g) => (
            <option key={g.id} value={g.id}>
              🎲 {g.name}
            </option>
          ))}
          <option value="__ADD_GROUP__">{t('headerBar.addGroupOption')}</option>
        </select>

        <span className="group-role-badge">{roleLabel}</span>
      </div>

      <div className="group-toolbar-actions">
        <button
          type="button"
          className="group-action-chip"
          onClick={onOpenMembersModal}
        >
          👥 {t('headerBar.membersBtn')}
          {canManageGroup && pendingMemberCount > 0 ? (
            <span className="group-badge-count">{pendingMemberCount}</span>
          ) : null}
        </button>

        {canCreateBoardGame ? (
          <>
            <button
              type="button"
              className="group-action-chip"
              onClick={onOpenCatalogModal}
            >
              {t('headerBar.catalogBtn')}
            </button>
            <button
              type="button"
              className="group-action-chip primary"
              onClick={onOpenQuickCreateModal}
            >
              {t('headerBar.quickCreateBtn')}
            </button>
          </>
        ) : null}
      </div>
    </section>
  )
}
