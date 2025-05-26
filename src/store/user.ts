import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface UserInfo {
  id: string
  username: string
  avatar: string
}

interface UserState {
  userInfo: UserInfo | null
  setUserInfo: (info: UserInfo) => void
  clearUserInfo: () => void
}

const useUserStore = create<UserState>()(
  devtools((set) => ({
    userInfo: null,
    setUserInfo: (info) => set({ userInfo: info }),
    clearUserInfo: () => set({ userInfo: null })
  }))
)

export default useUserStore
