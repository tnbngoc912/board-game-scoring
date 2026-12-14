'use client'

import React, { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { HomeShell } from '../shells/HomeShell'
import { PublicLandingView } from '../components/home/PublicLandingView'
import { useAuthStore } from '../store/authStore'

export default function HomePage() {
  const [hasHydrated, setHasHydrated] = useState(false)
  const { token, user, isAuthLoading, bootstrap } = useAuthStore(
    useShallow((state) => ({
      token: state.token,
      user: state.user,
      isAuthLoading: state.isAuthLoading,
      bootstrap: state.bootstrap,
    })),
  )

  useEffect(() => {
    setHasHydrated(true)
    bootstrap()
  }, [bootstrap])

  // Render trang Landing công khai đầy đủ nội dung SEO khi SSR hoặc khi khách chưa đăng nhập
  // (tránh chuyển hướng Googlebot sang /login gây lỗi Page with redirect / Soft 404).
  if (!hasHydrated || isAuthLoading || !token || !user) {
    return <PublicLandingView />
  }

  return <HomeShell />
}
