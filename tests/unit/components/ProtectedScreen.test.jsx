import React, { useEffect } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/',
}))

vi.mock('../../../src/components/group/GroupOnboardingView', () => ({
  GroupOnboardingView: () => <div data-testid="group-onboarding">GroupOnboardingView</div>,
}))

import {
  clearActiveGroupId,
  clearAuthToken,
  getActiveGroupId,
  setActiveGroupId,
} from '../../../src/api/backendService'
import { ProtectedScreen } from '../../../src/components/auth/ProtectedScreen'
import { useAuthStore } from '../../../src/store/authStore'
import { useGroupStore } from '../../../src/store/groupStore'
import { useAppDataStore } from '../../../src/store/appDataStore'

function ProtectedChild({ onMount }) {
  useEffect(() => {
    onMount()
  }, [onMount])

  return <div data-testid="protected-child">Protected Content</div>
}

describe('ProtectedScreen & no-group API guards', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    clearAuthToken()
    clearActiveGroupId()
    useAuthStore.setState({
      token: 'jwt-new-user',
      user: { id: 'u-new', name: 'New User', role: 'USER' },
      isAuthLoading: false,
      hasBootstrapped: true,
    })
    useGroupStore.setState({
      groups: [],
      activeGroupId: '',
      isLoadingGroups: false,
      hasLoadedGroups: false,
    })
    useAppDataStore.getState().resetAllGroupData()
  })

  it('không mount children và không gọi API nhóm khi người dùng mới chưa có nhóm', async () => {
    const onChildMount = vi.fn()
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ success: true, data: [] }),
    })

    render(
      <ProtectedScreen>
        <ProtectedChild onMount={onChildMount} />
      </ProtectedScreen>
    )

    // Render đầu tiên phải chờ tải nhóm, tuyệt đối không mount children
    expect(onChildMount).not.toHaveBeenCalled()
    expect(screen.queryByTestId('protected-child')).not.toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByTestId('group-onboarding')).toBeInTheDocument()
    })

    expect(onChildMount).not.toHaveBeenCalled()
    const calledUrls = fetchMock.mock.calls.map(([url]) => String(url))
    expect(calledUrls).toEqual(['/api/v1/groups/my-groups'])
  })

  it('chỉ hiện GroupOnboardingView và không mount children khi người dùng chỉ có nhóm PENDING', async () => {
    const onChildMount = vi.fn()
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          success: true,
          data: [{ _id: 'g-pending', name: 'Nhóm chờ duyệt', my_status: 'PENDING', my_role: 'MEMBER' }],
        }),
    })

    render(
      <ProtectedScreen>
        <ProtectedChild onMount={onChildMount} />
      </ProtectedScreen>
    )

    await waitFor(() => {
      expect(screen.getByTestId('group-onboarding')).toBeInTheDocument()
    })

    expect(onChildMount).not.toHaveBeenCalled()
    expect(getActiveGroupId()).toBeNull()
  })

  it('đợi tải nhóm rồi mới mount children cho user có nhóm đăng nhập trên thiết bị mới', async () => {
    const onChildMount = vi.fn()
    let resolveGroups
    const pendingPromise = new Promise((resolve) => {
      resolveGroups = resolve
    })

    vi.spyOn(globalThis, 'fetch').mockReturnValue(pendingPromise)

    render(
      <ProtectedScreen>
        <ProtectedChild onMount={onChildMount} />
      </ProtectedScreen>
    )

    // Trong lúc đang tải nhóm, children chưa được mount
    expect(onChildMount).not.toHaveBeenCalled()
    expect(screen.queryByTestId('protected-child')).not.toBeInTheDocument()

    resolveGroups({
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          success: true,
          data: [{ _id: 'g-active', name: 'Hội Cuối Tuần', my_status: 'ACTIVE', my_role: 'MEMBER' }],
        }),
    })

    await waitFor(() => {
      expect(screen.getByTestId('protected-child')).toBeInTheDocument()
    })

    expect(onChildMount).toHaveBeenCalledTimes(1)
    expect(getActiveGroupId()).toBe('g-active')
  })

  it('giữ nguyên hành vi render ngay children khi user quay lại đã có active_group_id hợp lệ trong localStorage', async () => {
    setActiveGroupId('g-existing')
    const onChildMount = vi.fn()

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      text: async () =>
        JSON.stringify({
          success: true,
          data: [{ _id: 'g-existing', name: 'CLB Homefun', my_status: 'ACTIVE', my_role: 'OWNER' }],
        }),
    })

    render(
      <ProtectedScreen>
        <ProtectedChild onMount={onChildMount} />
      </ProtectedScreen>
    )

    expect(screen.getByTestId('protected-child')).toBeInTheDocument()
    expect(onChildMount).toHaveBeenCalledTimes(1)

    await waitFor(() => {
      expect(useGroupStore.getState().hasLoadedGroups).toBe(true)
    })
  })

  it('appDataStore không gửi GET /users, /board-games hay /matches khi chưa có active_group_id', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')

    const [users, games, allGames, history] = await Promise.all([
      useAppDataStore.getState().fetchUsers(),
      useAppDataStore.getState().fetchBoardGames(),
      useAppDataStore.getState().fetchAllBoardGames(),
      useAppDataStore.getState().fetchHistory(),
    ])

    expect(users).toEqual([])
    expect(games).toEqual([])
    expect(allGames).toEqual([])
    expect(history).toEqual([])
    expect(fetchMock).not.toHaveBeenCalled()
    expect(useAppDataStore.getState().usersFetchedAt).toBe(0)
    expect(useAppDataStore.getState().boardGamesFetchedAt).toBe(0)
  })

  it('authStore.register xóa sạch trạng thái nhóm cũ trong store và localStorage', async () => {
    setActiveGroupId('g-stale')
    useGroupStore.setState({
      groups: [{ id: 'g-stale', my_status: 'ACTIVE' }],
      activeGroupId: 'g-stale',
      hasLoadedGroups: true,
      isLoadingGroups: false,
    })

    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        status: 201,
        text: async () =>
          JSON.stringify({
            success: true,
            data: {
              token: 'jwt-brand-new',
              user: { _id: 'u-brand-new', name: 'Brand New', email: 'new@example.com', role: 'USER' },
            },
          }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        text: async () =>
          JSON.stringify({
            success: true,
            data: { _id: 'u-brand-new', name: 'Brand New', email: 'new@example.com', role: 'USER' },
          }),
      })

    await useAuthStore.getState().register({
      name: 'Brand New',
      email: 'new@example.com',
      password: 'password123',
    })

    expect(getActiveGroupId()).toBeNull()
    expect(useGroupStore.getState().activeGroupId).toBe('')
    expect(useGroupStore.getState().hasLoadedGroups).toBe(false)
    expect(useGroupStore.getState().groups).toEqual([])
  })
})
