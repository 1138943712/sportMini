import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { getUserInfo } from '@/api/user'
import Taro from '@tarojs/taro'

interface UserInfo {
  id: number
  username: string
  avatar: string
  phoneNumber?: string
  realName?: string
  userType?: number
  phone?: string
  nickname?: string

}

interface UserState {
  userInfo: UserInfo | null
  loading: boolean
  setUserInfo: (info: UserInfo) => void
  clearUserInfo: () => void
  fetchUserInfo: () => Promise<void>
}

const useUserStore = create<UserState>()(
  devtools((set, get) => ({
    userInfo: null,
    loading: false,
    setUserInfo: (info) => set({ userInfo: info }),
    clearUserInfo: () => set({ userInfo: null }),
    fetchUserInfo: async () => {
      try {
        set({ loading: true })
        const result = await getUserInfo()

        if (result) {
          set({ userInfo: result.user })
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
        Taro.showToast({
          title: '获取用户信息失败',
          icon: 'none'
        })
      } finally {
        set({ loading: false })
      }
    }
  }))
)

export default useUserStore
