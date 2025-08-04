import { useEffect } from 'react'
import Taro from '@tarojs/taro'

/**
 * 检查token的自定义hook
 * 如果没有token，自动跳转到入口页面
 */
export const useTokenCheck = () => {
  useEffect(() => {
    const token = Taro.getStorageSync('token')
    if (!token) {
      Taro.reLaunch({
        url: '/pages/entrance/entrance'
      })
    }
  }, [])
}

/**
 * 检查token并返回是否有效的hook
 * @returns {boolean} 是否有有效的token
 */
export const useTokenValidation = (): boolean => {
  const token = Taro.getStorageSync('token')
  return !!token
}