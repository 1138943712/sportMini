import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Taro from "@tarojs/taro";

interface Endpoint {
  id: number;
  name: string;
  color: string;
  icon: string;
  description: string;
  route: string;
}

interface AppState {
  endpoint: Endpoint | null;
  setEndpoint: (endpoint: Endpoint) => void;
}

const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      endpoint: null,
      setEndpoint: (endpoint) => set({ endpoint }),
    }),
    {
      name: 'app-storage', // 本地存储的key
      storage: {
        getItem: (name) => Taro.getStorageSync(name), // 使用Taro的存储
        setItem: (name, value) => Taro.setStorageSync(name, value),
        removeItem: (name) => Taro.removeStorageSync(name),
      },
    }
  )
);

export { useAppStore };
