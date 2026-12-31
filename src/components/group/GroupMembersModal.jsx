import React, { useCallback, useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Shield, Trash2 } from 'lucide-react'
import {
  approveGroupMember,
  deleteGroupMember,
  getGroupMembers,
  rejectGroupMember,
  updateGroupMemberPermissions,
} from '../../api/backendService'

const PERMISSION_RESOURCE_KEYS = ['MATCH', 'BOARDGAME', 'USER', 'CATEGORY']
const PERMISSION_ACTION_KEYS = ['READ', 'CREATE', 'EDIT', 'DELETE']

function getDefaultPerms(raw) {
  return {
    MATCH: Array.isArray(raw?.MATCH) ? [...raw.MATCH] : ['READ'],
    BOARDGAME: Array.isArray(raw?.BOARDGAME) ? [...raw.BOARDGAME] : ['READ'],
    USER: Array.isArray(raw?.USER) ? [...raw.USER] : ['READ'],
    CATEGORY: Array.isArray(raw?.CATEGORY) ? [...raw.CATEGORY] : ['READ'],
  }
}

export function GroupMembersModal({
  isOpen,
  group,
  canManage,
  onClose,
  onUpdated,
  toast,
}) {
  const t = useTranslations('group.membersModal')
  const tRoles = useTranslations('group.roles')
  const [members, setMembers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [editingMemberId, setEditingMemberId] = useState('')
  const [draftPermissions, setDraftPermissions] = useState(getDefaultPerms(null))
  const [isSavingPerms, setIsSavingPerms] = useState(false)
  const [confirmDeleteMember, setConfirmDeleteMember] = useState(null)

  const groupId = group?.id || group?._id

  const loadMembers = useCallback(async () => {
    if (!groupId) return
    setIsLoading(true)
    try {
      const list = await getGroupMembers(groupId)
      setMembers(list || [])
    } catch {
      toast?.(t('loadError'))
    } finally {
      setIsLoading(false)
    }
  }, [groupId, toast, t])

  useEffect(() => {
    if (isOpen && groupId) {
      loadMembers()
    }
  }, [isOpen, groupId, loadMembers])

  if (!isOpen || !group) return null

  const pendingMembers = members.filter((m) => m.status === 'PENDING')
  const activeMembers = members.filter((m) => (m.status || 'ACTIVE') === 'ACTIVE')
  const removedMembers = members.filter((m) => m.status === 'REMOVED')

  async function handleCopyInviteCode() {
    if (!group.invite_code) return
    try {
      await navigator.clipboard.writeText(group.invite_code)
      toast?.(t('copiedToast'))
    } catch {
      toast?.(t('inviteCodeFallback', { code: group.invite_code }))
    }
  }

  async function handleApprove(member) {
    const mid = member._id || member.id
    try {
      await approveGroupMember(groupId, mid)
      toast?.(t('approvedToast', { name: member.display_name }))
      await loadMembers()
      onUpdated?.()
    } catch (error) {
      toast?.(error?.message || t('approveError'))
    }
  }

  async function handleReject(member) {
    const mid = member._id || member.id
    try {
      await rejectGroupMember(groupId, mid)
      toast?.(t('rejectedToast', { name: member.display_name }))
      await loadMembers()
      onUpdated?.()
    } catch (error) {
      toast?.(error?.message || t('rejectError'))
    }
  }

  function openPermissionEditor(member) {
    const mid = String(member._id || member.id)
    if (editingMemberId === mid) {
      setEditingMemberId('')
      return
    }
    setEditingMemberId(mid)
    setDraftPermissions(getDefaultPerms(member.permissions))
  }

  function togglePermissionAction(resourceKey, actionKey) {
    if (actionKey === 'READ') return
    setDraftPermissions((prev) => {
      const current = prev[resourceKey] || ['READ']
      const exists = current.includes(actionKey)
      const next = exists
        ? current.filter((a) => a !== actionKey)
        : [...current, actionKey]
      if (!next.includes('READ')) next.unshift('READ')
      return {
        ...prev,
        [resourceKey]: next,
      }
    })
  }

  async function handleSavePermissions(member) {
    const mid = member._id || member.id
    setIsSavingPerms(true)
    try {
      await updateGroupMemberPermissions(groupId, mid, draftPermissions)
      toast?.(t('permsUpdatedToast', { name: member.display_name }))
      setEditingMemberId('')
      await loadMembers()
      onUpdated?.()
    } catch (error) {
      toast?.(error?.message || t('permsSaveError'))
    } finally {
      setIsSavingPerms(false)
    }
  }

  async function handleConfirmDelete() {
    if (!confirmDeleteMember) return
    const mid = confirmDeleteMember._id || confirmDeleteMember.id
    try {
      const res = await deleteGroupMember(groupId, mid)
      toast?.(res?.message || t('removedToast', { name: confirmDeleteMember.display_name }))
      setConfirmDeleteMember(null)
      await loadMembers()
      onUpdated?.()
    } catch (error) {
      toast?.(error?.message || t('removeError'))
    }
  }

  return (
    <div className="group-modal-backdrop" onClick={onClose}>
      <div className="group-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="group-modal-header">
          <h2>{t('title', { name: group.name })}</h2>
          <button type="button" className="group-modal-close" onClick={onClose} aria-label={t('closeAria')}>
            ✕
          </button>
        </div>

        <div className="group-modal-body">
          {group.invite_code ? (
            <div className="group-invite-box">
              <div>
                <div className="group-member-sub">{t('inviteCodeLabel')}</div>
                <div className="group-invite-code">{group.invite_code}</div>
              </div>
              <button type="button" className="group-btn-secondary" onClick={handleCopyInviteCode}>
                {t('copyCode')}
              </button>
            </div>
          ) : null}

          {canManage && pendingMembers.length > 0 ? (
            <section className="group-pending-banner">
              <div className="group-pending-banner-title">
                {t('pendingTitle', { count: pendingMembers.length })}
              </div>
              <div className="group-member-list">
                {pendingMembers.map((member) => {
                  const mid = String(member._id || member.id)
                  const email = member.user_id?.email || ''
                  return (
                    <div key={mid} className="group-member-card">
                      <div className="group-member-top">
                        <div>
                          <div className="group-member-name">{member.display_name}</div>
                          {email ? <div className="group-member-sub">{email}</div> : null}
                        </div>
                        <div className="group-member-actions">
                          <button
                            type="button"
                            className="group-action-chip primary"
                            onClick={() => handleApprove(member)}
                          >
                            {t('approve')}
                          </button>
                          <button
                            type="button"
                            className="group-btn-danger"
                            onClick={() => handleReject(member)}
                          >
                            {t('reject')}
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ) : null}

          {confirmDeleteMember ? (
            <div className="group-pending-banner" role="alertdialog">
              <div className="group-pending-banner-title">
                {t('confirmDeleteTitle', { name: confirmDeleteMember.display_name })}
              </div>
              <div className="group-pending-banner-desc">
                {t('confirmDeleteDescPrefix')} <strong>{t('confirmDeleteStatus')}</strong>.
              </div>
              <div className="group-member-actions">
                <button type="button" className="group-btn-danger" onClick={handleConfirmDelete}>
                  {t('confirmDeleteBtn')}
                </button>
                <button
                  type="button"
                  className="group-btn-secondary"
                  onClick={() => setConfirmDeleteMember(null)}
                >
                  {t('cancelBtn')}
                </button>
              </div>
            </div>
          ) : null}

          <div className="group-member-sub">
            {t('activeTitle', { count: activeMembers.length })}
          </div>

          {isLoading ? (
            <div className="group-note-box">{t('loading')}</div>
          ) : (
            <div className="group-member-list">
              {activeMembers.map((member) => {
                const mid = String(member._id || member.id)
                const isOwner = member.role === 'OWNER'

                return (
                  <div key={mid} className="group-member-card">
                    <div className="group-member-top">
                      <div className="group-member-info">
                        <span className="group-member-name">{member.display_name}</span>
                        <span className="group-role-badge">
                          {isOwner ? tRoles('OWNER') : tRoles('MEMBER')}
                        </span>
                      </div>

                      {canManage && !isOwner ? (
                        <div className="group-member-actions">
                          <button
                            type="button"
                            className={`group-member-icon-btn ${editingMemberId === mid ? 'group-member-icon-btn--active' : ''}`}
                            onClick={() =>
                              editingMemberId === mid
                                ? setEditingMemberId(null)
                                : openPermissionEditor(member)
                            }
                            title={t('permissionsTitle')}
                            aria-label={t('permissionsAria')}
                          >
                            <Shield size={16} />
                          </button>
                          <button
                            type="button"
                            className="group-member-icon-btn group-member-icon-btn--danger"
                            onClick={() => setConfirmDeleteMember(member)}
                            title={t('removeTitle')}
                            aria-label={t('removeAria')}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ) : null}
                    </div>

                    {editingMemberId === mid ? (
                      <div className="group-perm-box">
                        {PERMISSION_RESOURCE_KEYS.map((resKey) => {
                          const currentActions = draftPermissions[resKey] || ['READ']
                          return (
                            <div key={resKey} className="group-perm-row">
                              <span className="group-perm-label">{t(`resources.${resKey}`)}</span>
                              <div className="group-perm-checks">
                                {PERMISSION_ACTION_KEYS.map((actKey) => (
                                  <label key={actKey} className="group-perm-check">
                                    <input
                                      type="checkbox"
                                      checked={currentActions.includes(actKey)}
                                      disabled={actKey === 'READ'}
                                      onChange={() => togglePermissionAction(resKey, actKey)}
                                    />
                                    {t(`actions.${actKey}`)}
                                  </label>
                                ))}
                              </div>
                            </div>
                          )
                        })}
                        <div className="group-member-actions">
                          <button
                            type="button"
                            className="group-action-chip primary"
                            disabled={isSavingPerms}
                            onClick={() => handleSavePermissions(member)}
                          >
                            {isSavingPerms ? t('savingPerms') : t('savePerms')}
                          </button>
                          <button
                            type="button"
                            className="group-action-chip"
                            onClick={() => setEditingMemberId('')}
                          >
                            {t('closePerms')}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          )}

          {removedMembers.length > 0 ? (
            <>
              <div className="group-member-sub">
                {t('removedSectionTitle', { count: removedMembers.length })}
              </div>
              <div className="group-member-list">
                {removedMembers.map((member) => (
                  <div key={String(member._id || member.id)} className="group-member-card">
                    <div className="group-member-top">
                      <div>
                        <div className="group-member-name">
                          {member.display_name}{' '}
                          <span className="group-role-badge">{t('removedBadge')}</span>
                        </div>
                        <div className="group-member-sub">
                          {t('preservedHistory', { count: member.stats?.played_count || 0 })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
