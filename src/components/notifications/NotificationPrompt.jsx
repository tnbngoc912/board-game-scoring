'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Icon } from '../ui/Icon'
import { Button } from '../ui/Button'

const NOTIFICATION_PROMPT_DISMISSED_KEY = 'scorekeeper_fcm_prompt_dismissed'
const FCM_ENABLED_KEY = 'scorekeeper_fcm_enabled'
const NOTIFICATION_PROMPT_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000
const ALLOWED_STEPS = ['games', 'history-detail']

function shouldShowNotificationPrompt(activeStep) {
  if (typeof window === 'undefined') return false
  if (!ALLOWED_STEPS.includes(activeStep)) return false
  try {
    if (window.localStorage.getItem(FCM_ENABLED_KEY) === 'true') return false
    if (activeStep === 'games') {
      const dismissedUntil = Number(window.localStorage.getItem(NOTIFICATION_PROMPT_DISMISSED_KEY)) || 0
      return Date.now() > dismissedUntil
    }
    return true
  } catch {
    return false
  }
}

export function NotificationPrompt({ toast, activeStep }) {
  const [isVisible, setIsVisible] = useState(() => shouldShowNotificationPrompt(activeStep))
  const [isEnabling, setIsEnabling] = useState(false)

  useEffect(() => {
    setIsVisible(shouldShowNotificationPrompt(activeStep))
  }, [activeStep])

  const handleEnable = useCallback(async () => {
    if (isEnabling) return

    setIsEnabling(true)
    try {
      const { enableFcmNotifications } = await import('../../api/firebaseNotifications')
      await enableFcmNotifications()
      setIsVisible(false)
      if (toast) toast('Đã bật thông báo')
    } catch (error) {
      if (toast) toast(error?.message || 'Không bật được thông báo')
    } finally {
      setIsEnabling(false)
    }
  }, [isEnabling, toast])

  const handleDismiss = useCallback(() => {
    if (activeStep === 'games') {
      // Ở trang chủ (home): Lưu snooze 7 ngày vào localStorage
      window.localStorage.setItem(NOTIFICATION_PROMPT_DISMISSED_KEY, String(Date.now() + NOTIFICATION_PROMPT_SNOOZE_MS))
    }
    // Ở cả hai trang: Ẩn tạm thời trên giao diện hiện tại
    setIsVisible(false)
  }, [activeStep])

  if (!isVisible) return null

  return (
    <section className="home-notification-banner" aria-label="Bật thông báo">
      <div className="home-notification-header">
        <Icon src="/notification.png" size={24} color="var(--color-text)" className="home-notification-icon" />
        <h2 className="home-notification-title">Bật thông báo khi có bình luận mới?</h2>
      </div>
      <div className="home-notification-actions">
        <Button 
          variant="ghost" 
          className="home-notification-btn-dismiss" 
          onClick={handleDismiss}
        >
          Để sau
        </Button>
        <Button 
          variant="primary" 
          className="home-notification-btn-confirm" 
          onClick={handleEnable} 
          disabled={isEnabling}
        >
          {isEnabling ? 'Đang bật...' : 'Bật luôn khỏi quên'}
        </Button>
      </div>
    </section>
  )
}
