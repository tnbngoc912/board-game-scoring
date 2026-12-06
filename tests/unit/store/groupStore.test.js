import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../../src/api/backendService', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    getMyGroups: vi.fn(),
    createGroup: vi.fn(),
    joinGroupByInviteCode: vi.fn(),
  }
})

import { getMyGroups, setActiveGroupId, clearActiveGroupId } from '../../../src/api/backendService'
import { useGroupStore } from '../../../src/store/groupStore'
import { useAppDataStore } from '../../../src/store/appDataStore'

describe('groupStore', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    clearActiveGroupId()
    useGroupStore.setState({
      groups: [],
      activeGroupId: '',
      isLoadingGroups: false,
      hasLoadedGroups: false,
    })
  })

  it('fetchMyGroups bỏ qua nhóm PENDING và chọn nhóm ACTIVE đầu tiên khi chưa có storedId', async () => {
    getMyGroups.mockResolvedValue([
      { _id: 'g-pending', name: 'Pending Group', my_status: 'PENDING', my_role: 'MEMBER' },
      { _id: 'g-homefun', name: 'CLB Homefun', my_status: 'ACTIVE', my_role: 'OWNER' },
    ])

    await useGroupStore.getState().fetchMyGroups({ force: true })

    const state = useGroupStore.getState()
    expect(state.activeGroupId).toBe('g-homefun')
    expect(window.localStorage.getItem('active_group_id')).toBe('g-homefun')
    expect(state.groups).toHaveLength(2)
  })

  it('fetchMyGroups giữ đúng active_group_id đã lưu nếu nhóm đó vẫn ACTIVE', async () => {
    setActiveGroupId('g-second')
    getMyGroups.mockResolvedValue([
      { _id: 'g-first', name: 'Group 1', my_status: 'ACTIVE' },
      { _id: 'g-second', name: 'Group 2', my_status: 'ACTIVE' },
    ])

    await useGroupStore.getState().fetchMyGroups({ force: true })
    expect(useGroupStore.getState().activeGroupId).toBe('g-second')
  })

  it('selectGroup cập nhật activeGroupId và reset cache dữ liệu của appDataStore', () => {
    const resetSpy = vi.spyOn(useAppDataStore.getState(), 'resetAllGroupData')

    useGroupStore.getState().selectGroup('g-new')

    expect(useGroupStore.getState().activeGroupId).toBe('g-new')
    expect(window.localStorage.getItem('active_group_id')).toBe('g-new')
    expect(resetSpy).toHaveBeenCalledTimes(1)
  })
})
