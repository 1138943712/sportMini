import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

interface GlobalState {
  token: string
  setToken: (token: string) => void
  clearToken: () => void
}

const useStore = create<GlobalState>()(
  devtools(
    persist(
      (set) => ({
        token: '',
        setToken: (token: string) => set({ token }),
        clearToken: () => set({ token: '' })
      }),
      {
        name: 'global-storage'
      }
    )
  )
)

export default useStore