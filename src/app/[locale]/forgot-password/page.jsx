'use client'

import { useRouter } from '../../../i18n/navigation'
import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ForgotPasswordScreen } from '../../../components/ForgotPasswordScreen'
import { Toast } from '../../../components/Toast'
import { useToast } from '../../../hooks/useToast'
import { useAuthStore } from '../../../store/authStore'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const t = useTranslations('auth.forgot')
  const forgotPassword = useAuthStore((state) => state.forgotPassword)
  const { message, visible, show } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(email) {
    if (!email) {
      show(t('emailRequired'))
      return
    }
    try {
      setIsSubmitting(true)
      await forgotPassword(email)
      show(t('sentSuccess'))
    } catch (error) {
      show(error?.message || t('sentError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-shell screen-setup">
      <ForgotPasswordScreen
        onSubmit={handleSubmit}
        onBack={() => router.push('/login')}
        isSubmitting={isSubmitting}
      />
      <Toast message={message} visible={visible} />
    </div>
  )
}
