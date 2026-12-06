import { describe, expect, it, beforeEach } from 'vitest'
import { renderHook } from '@testing-library/react'
import { usePermissions } from '../../../src/hooks/usePermissions.js'
import { useAuthStore } from '../../../src/store/authStore.js'
import { useGroupStore } from '../../../src/store/groupStore.js'

describe('usePermissions', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, isAuthenticated: false })
    useGroupStore.setState({ groups: [], activeGroupId: '', hasLoadedGroups: false, isLoadingGroups: false })
  })

  it('cấp toàn quyền cho chủ nhóm (OWNER) trong activeGroup', () => {
    useAuthStore.setState({ user: { id: 'u-lam', role: 'USER' }, isAuthenticated: true })
    useGroupStore.setState({
      activeGroupId: 'g-homefun',
      groups: [
        {
          id: 'g-homefun',
          my_status: 'ACTIVE',
          my_role: 'OWNER',
          my_permissions: { MATCH: ['READ'] },
        },
      ],
    })

    const { result } = renderHook(() => usePermissions())
    expect(result.current.isAdmin).toBe(true)
    expect(result.current.groupRole).toBe('OWNER')
    expect(result.current.match.canCreate).toBe(true)
    expect(result.current.match.canDelete).toBe(true)
    expect(result.current.boardGame.canCreate).toBe(true)
  })

  it('kiểm tra quyền chi tiết theo my_permissions cho thành viên thường (MEMBER)', () => {
    useAuthStore.setState({ user: { id: 'u-luan', role: 'USER' }, isAuthenticated: true })
    useGroupStore.setState({
      activeGroupId: 'g-homefun',
      groups: [
        {
          id: 'g-homefun',
          my_status: 'ACTIVE',
          my_role: 'MEMBER',
          my_permissions: {
            MATCH: ['READ', 'CREATE', 'EDIT'],
            BOARDGAME: ['READ'],
            USER: ['READ'],
          },
        },
      ],
    })

    const { result } = renderHook(() => usePermissions())
    expect(result.current.isAdmin).toBe(false)
    expect(result.current.match.canCreate).toBe(true)
    expect(result.current.match.canEdit).toBe(true)
    expect(result.current.match.canDelete).toBe(false)
    expect(result.current.boardGame.canRead).toBe(true)
    expect(result.current.boardGame.canCreate).toBe(false)
  })

  it('mặc định chỉ cho READ nếu MEMBER không có quyền mở rộng', () => {
    useAuthStore.setState({ user: { id: 'u-mem', role: 'USER' }, isAuthenticated: true })
    useGroupStore.setState({
      activeGroupId: 'g-homefun',
      groups: [
        {
          id: 'g-homefun',
          my_status: 'ACTIVE',
          my_role: 'MEMBER',
          my_permissions: { MATCH: ['READ'] },
        },
      ],
    })

    const { result } = renderHook(() => usePermissions())
    expect(result.current.match.canRead).toBe(true)
    expect(result.current.match.canCreate).toBe(false)
    expect(result.current.user.canCreate).toBe(false)
  })

  it('cấp toàn quyền cho System ADMIN bất kể groupRole', () => {
    useAuthStore.setState({ user: { id: 'u-admin', role: 'ADMIN' }, isAuthenticated: true })
    useGroupStore.setState({
      activeGroupId: 'g-homefun',
      groups: [{ id: 'g-homefun', my_status: 'ACTIVE', my_role: 'MEMBER', my_permissions: {} }],
    })

    const { result } = renderHook(() => usePermissions())
    expect(result.current.isSystemAdmin).toBe(true)
    expect(result.current.isAdmin).toBe(true)
    expect(result.current.match.canDelete).toBe(true)
  })
})
