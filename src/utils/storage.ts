import Taro from '@tarojs/taro'

export const storage = {
  // 设置存储
  set(key: string, data: any): void {
    try {
      Taro.setStorageSync(key, JSON.stringify(data))
    } catch (e) {
      console.error('Storage Set Error:', e)
    }
  },

  // 获取存储
  get<T = any>(key: string): T | null {
    try {
      const value = Taro.getStorageSync(key)
      return value ? JSON.parse(value) : null
    } catch (e) {
      console.error('Storage Get Error:', e)
      return null
    }
  },

  // 删除存储
  remove(key: string): void {
    try {
      Taro.removeStorageSync(key)
    } catch (e) {
      console.error('Storage Remove Error:', e)
    }
  },

  // 清除所有存储
  clear(): void {
    try {
      Taro.clearStorageSync()
    } catch (e) {
      console.error('Storage Clear Error:', e)
    }
  }
}
