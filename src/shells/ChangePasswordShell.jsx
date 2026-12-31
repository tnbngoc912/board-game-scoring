import { useRouter } from '../i18n/navigation'
import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useAuthStore } from '../store/authStore'
import { ProtectedScreen } from '../components/auth/ProtectedScreen'
import { useToast } from '../hooks/useToast'
import { Toast } from '../components/Toast'
import { Header } from '../components/Header'
import { Icon } from '../components/ui/Icon'
import { PasswordInput } from '../components/ui/PasswordInput'

export function ChangePasswordShell() {
  const router = useRouter()
  const t = useTranslations('account.changePasswordPage')
  const { changePassword } = useAuthStore()
  const { message, visible, show: showToast } = useToast()

  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast(t('fillAllError'))
      return
    }

    if (newPassword !== confirmPassword) {
      showToast(t('mismatchError'))
      return
    }

    if (newPassword.length < 6) {
      showToast(t('minLengthError'))
      return
    }

    try {
      setIsSubmitting(true)
      await changePassword(oldPassword, newPassword)
      showToast(t('successToast'))
      
      setOldPassword('')
      setNewPassword('')
      setConfirmPassword('')

      setTimeout(() => {
        router.push('/account')
      }, 1500)
    } catch (error) {
      showToast(error?.message || t('wrongOldError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <ProtectedScreen>
      <div className="app-shell change-password-screen">
        <Header onBack={() => router.push('/account')} />

        <main className="change-password-content">
          <h1 className="change-password-title">{t('title')}</h1>

          <form onSubmit={handleSubmit} className="change-password-form">
            <PasswordInput
              id="old-password"
              placeholder={t('oldPlaceholder')}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              disabled={isSubmitting}
              required
            />

            <PasswordInput
              id="new-password"
              placeholder={t('newPlaceholder')}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={isSubmitting}
              required
            />

            <PasswordInput
              id="confirm-password"
              placeholder={t('confirmPlaceholder')}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isSubmitting}
              required
            />

            <button
              type="submit"
              className="btn-change-password-submit"
              disabled={isSubmitting}
            >
              <Icon src="/change-pass.png" size={24} color="currentColor" />
              <span>{isSubmitting ? t('submitting') : t('submit')}</span>
            </button>
          </form>
        </main>

        <Toast message={message} visible={visible} />
      </div>
    </ProtectedScreen>
  )
}
