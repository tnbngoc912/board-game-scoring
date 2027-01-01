import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Header } from '../Header'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { SwitchTabs } from '../ui/SwitchTabs'
import { useGroupStore } from '../../store/groupStore'
import { useAuthStore } from '../../store/authStore'

export function GroupOnboardingView({ toast, onClose, isModal = false, onSuccess }) {
  const t = useTranslations('group.onboarding')
  const [activeTab, setActiveTab] = useState('join')
  const [inviteCode, setInviteCode] = useState('')
  const [groupName, setGroupName] = useState('')
  const [groupDesc, setGroupDesc] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const groups = useGroupStore((state) => state.groups)
  const fetchMyGroups = useGroupStore((state) => state.fetchMyGroups)
  const joinGroup = useGroupStore((state) => state.joinGroup)
  const createGroup = useGroupStore((state) => state.createGroup)
  const logout = useAuthStore((state) => state.logout)
  const user = useAuthStore((state) => state.user)

  const pendingGroups = groups.filter((g) => g.my_status === 'PENDING')

  async function handleJoinByCode(event) {
    event.preventDefault()
    const cleanCode = inviteCode.trim().toUpperCase()
    if (!cleanCode) {
      toast?.(t('inviteCodeRequired'))
      return
    }

    setIsSubmitting(true)
    try {
      const result = await joinGroup(cleanCode)
      setInviteCode('')
      toast?.(
        result?.message ||
          (result?.pendingApproval
            ? t('joinPendingToast')
            : t('joinSuccessToast'))
      )
      onSuccess?.()
      if (!result?.pendingApproval && onClose) {
        onClose()
      }
    } catch (error) {
      toast?.(error?.message || t('joinErrorToast'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleCreateGroup(event) {
    event.preventDefault()
    const cleanName = groupName.trim()
    if (!cleanName) {
      toast?.(t('groupNameRequired'))
      return
    }

    setIsSubmitting(true)
    try {
      await createGroup({
        name: cleanName,
        description: groupDesc.trim(),
      })
      toast?.(t('createSuccessToast'))
      setGroupName('')
      setGroupDesc('')
      onSuccess?.()
      onClose?.()
    } catch (error) {
      toast?.(error?.message || t('createErrorToast'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleRefreshStatus() {
    setIsRefreshing(true)
    try {
      const updated = await fetchMyGroups({ force: true })
      const hasActive = updated.some((g) => g.my_status === 'ACTIVE')
      if (hasActive) {
        toast?.(t('approvedToast'))
        onSuccess?.()
        onClose?.()
      } else {
        toast?.(t('stillPendingToast'))
      }
    } catch {
      toast?.(t('statusCheckError'))
    } finally {
      setIsRefreshing(false)
    }
  }

  const content = (
    <>
      {pendingGroups.length > 0 ? (
        <div className="group-pending-banner" role="status" style={isModal ? { margin: 0 } : undefined}>
          <div className="group-pending-banner-title">
            {t('pendingTitle', { count: pendingGroups.length })}
          </div>
          <div className="group-pending-banner-desc">
            {t('pendingDescPrefix')}{' '}
            <strong>{pendingGroups.map((g) => g.name).join(', ')}</strong>{t('pendingDescSuffix')}
          </div>
          <Button
            variant="secondary"
            onClick={handleRefreshStatus}
            disabled={isRefreshing}
            style={{ width: '100%', marginTop: 'var(--space-2)' }}
          >
            {isRefreshing ? t('checkingStatus') : t('checkStatusBtn')}
          </Button>
        </div>
      ) : null}

      <section className={`group-onboarding-card ${isModal ? 'group-onboarding-card-modal' : ''}`}>
        {isModal ? (
          <div className="group-modal-header-inline">
            <div>
              <div className="group-onboarding-title">{t('modalTitle')}</div>
              <p className="group-onboarding-subtitle">
                {t('modalSubtitle')}
              </p>
            </div>
            {onClose ? (
              <button
                type="button"
                className="group-modal-close-icon"
                onClick={onClose}
                aria-label={t('closePopupAria')}
              >
                ✕
              </button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="group-onboarding-title">
              {t('greeting', { namePart: user?.name ? `, ${user.name}` : '' })}
            </div>
            <p className="group-onboarding-subtitle">
              {t('pageSubtitle')}
            </p>
          </>
        )}

        <SwitchTabs
          options={[
            { value: 'join', label: t('tabJoin') },
            { value: 'create', label: t('tabCreate') },
          ]}
          value={activeTab}
          onChange={(nextTab) => setActiveTab(nextTab)}
          layoutId="group-onboarding-pill"
          ariaLabel={t('tabsAria')}
        />

        {activeTab === 'join' ? (
          <form className="group-form" onSubmit={handleJoinByCode} style={{ marginTop: 'var(--space-3)' }}>
            <div className="group-field">
              <label htmlFor="invite-code-input">{t('inviteCodeLabel')}</label>
              <Input
                id="invite-code-input"
                required
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder={t('inviteCodePlaceholder')}
                autoCapitalize="characters"
              />
            </div>

            <Button
              variant="primary"
              type="submit"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              {isSubmitting ? t('joiningBtn') : t('joinBtn')}
            </Button>
          </form>
        ) : (
          <form className="group-form" onSubmit={handleCreateGroup} style={{ marginTop: 'var(--space-3)' }}>
            <div className="group-field">
              <label htmlFor="group-name-input">{t('groupNameLabel')}</label>
              <Input
                id="group-name-input"
                required
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder={t('groupNamePlaceholder')}
              />
            </div>

            <div className="group-field">
              <label htmlFor="group-desc-input">{t('groupDescLabel')}</label>
              <textarea
                id="group-desc-input"
                value={groupDesc}
                onChange={(e) => setGroupDesc(e.target.value)}
                placeholder={t('groupDescPlaceholder')}
                rows={3}
              />
            </div>

            <Button
              variant="primary"
              type="submit"
              disabled={isSubmitting}
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
            >
              {isSubmitting ? t('creatingBtn') : t('createBtn')}
            </Button>
          </form>
        )}
      </section>

      {!isModal && !onClose ? (
        <Button
          variant="secondary"
          onClick={() => logout()}
          style={{ width: '100%' }}
        >
          {t('logoutBtn')}
        </Button>
      ) : null}
    </>
  )

  if (isModal) {
    return (
      <div className="group-modal-backdrop group-modal-centered" onClick={onClose} role="dialog" aria-modal="true">
        <div className="group-modal-dialog-wrap" onClick={(e) => e.stopPropagation()}>
          {content}
        </div>
      </div>
    )
  }

  return (
    <div className="group-onboarding-shell">
      <Header
        title={t('headerTitle')}
        onClose={onClose}
      />

      <div className="group-onboarding-body">
        <div className="group-onboarding-content">
          {content}
        </div>
      </div>
    </div>
  )
}
