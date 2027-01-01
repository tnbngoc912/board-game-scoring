import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  changePassword,
  clearAuthToken,
  forgotPassword,
  getMyProfile,
  login as loginApi,
  register as registerApi,
  registerTokenExpiredListener,
  setAuthToken,
} from '../api/backendService'
import { useGroupStore } from './groupStore'
import { useAppDataStore } from './appDataStore'
import { getDocumentLocale } from '../utils/formatters'

function authMsg(vi, en) {
  return getDocumentLocale() === 'en' ? en : vi
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      token: '',
      user: null,
      isAuthLoading: true,
      hasBootstrapped: false,

      async bootstrap() {
        const { token, user, hasBootstrapped } = get()
        if (hasBootstrapped) {
          set({ isAuthLoading: false })
          return
        }

        if (!token) {
          set({ user: null, isAuthLoading: false, hasBootstrapped: true })
          return
        }

        setAuthToken(token)
        if (user) {
          set({ isAuthLoading: false, hasBootstrapped: true })
          return
        }

        try {
          const user = await getMyProfile()
          set({ user, isAuthLoading: false, hasBootstrapped: true })
        } catch {
          clearAuthToken()
          set({ token: '', user: null, isAuthLoading: false, hasBootstrapped: true })
        }
      },

      async login(email, password) {
        const { token } = await loginApi({ email, password })
        if (!token) throw new Error(authMsg('Khong nhan duoc token', 'Authentication token missing'))
        useGroupStore.getState().clearGroups()
        useAppDataStore.getState().resetAllGroupData()
        setAuthToken(token)
        try {
          const user = await getMyProfile()
          set({ token, user })
          return user
        } catch (error) {
          clearAuthToken()
          throw new Error(error?.message || authMsg('Không thể tải thông tin tài khoản', 'Unable to load account profile'))
        }
      },

      async register({ name, email, password }) {
        const { token, user: registeredUser } = await registerApi({ name, email, password })
        if (!token) throw new Error(authMsg('Không nhận được token sau khi đăng ký', 'Registration token missing'))
        useGroupStore.getState().clearGroups()
        useAppDataStore.getState().resetAllGroupData()
        setAuthToken(token)
        try {
          const user = (await getMyProfile()) || registeredUser
          set({ token, user })
          return user
        } catch {
          set({ token, user: registeredUser })
          return registeredUser
        }
      },

      async forgotPassword(email) {
        return forgotPassword(email)
      },

      async refreshProfile() {
        const user = await getMyProfile()
        set({ user })
        return user
      },

      setPreferredLocale(preferredLocale) {
        const currentUser = get().user
        if (!currentUser || !preferredLocale) return
        set({ user: { ...currentUser, preferred_locale: preferredLocale } })
      },

      async changePassword(oldPassword, newPassword) {
        return changePassword({ oldPassword, newPassword })
      },

      logout() {
        clearAuthToken()
        useGroupStore.getState().clearGroups()
        useAppDataStore.getState().resetAllGroupData()
        set({ token: '', user: null, hasBootstrapped: true })
      },
    }),
    {
      name: 'scorekeeper-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
)

registerTokenExpiredListener(() => {
  useAuthStore.getState().logout()
})
