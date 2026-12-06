import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  clearActiveGroupId,
  clearAuthToken,
  getActiveGroupId,
  getMyGroups,
  registerTokenExpiredListener,
  setActiveGroupId,
  setAuthToken,
} from '../../../src/api/backendService'

describe('backendService headers & auth handling', () => {
  beforeEach(() => {
    clearAuthToken()
    clearActiveGroupId()
    registerTokenExpiredListener(null)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('tự động đính kèm Authorization và X-Group-Id vào mọi API request', async () => {
    setAuthToken('jwt-test-token')
    setActiveGroupId('group-123')

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ data: [] }),
    })

    await getMyGroups()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [, options] = fetchMock.mock.calls[0]
    expect(options.headers.Authorization).toBe('Bearer jwt-test-token')
    expect(options.headers['X-Group-Id']).toBe('group-123')
  })

  it('clearAuthToken xóa sạch cả token lẫn active_group_id (chống lộ dữ liệu khi đổi tài khoản)', () => {
    setAuthToken('jwt-old')
    setActiveGroupId('group-old')

    clearAuthToken()

    expect(window.localStorage.getItem('scorekeeper_auth_token')).toBeNull()
    expect(window.localStorage.getItem('active_group_id')).toBeNull()
    expect(getActiveGroupId()).toBeNull()
  })

  it('gọi tokenExpiredListener khi API trả về 401 Unauthorized', async () => {
    const onExpired = vi.fn()
    registerTokenExpiredListener(onExpired)

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 401,
      text: async () => JSON.stringify({ message: 'Token hết hạn' }),
    })

    await expect(getMyGroups()).rejects.toThrow('Token hết hạn')
    expect(onExpired).toHaveBeenCalledTimes(1)
  })
})
