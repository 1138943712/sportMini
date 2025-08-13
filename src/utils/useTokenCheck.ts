import { useEffect } from 'react'
import Taro from '@tarojs/taro'

/**
 * 检查token的自定义hook
 * 如果没有token，自动跳转到登录页面
 */
export const useTokenCheck = () => {
  useEffect(() => {
    const token = Taro.getStorageSync('token')
    if (!token) {
      // 检查是否已选择体育馆和身份
      const selectedGym = Taro.getStorageSync('selectedGym')
      const endpoint = Taro.getStorageSync('app-storage')?.endpoint
      
      if (selectedGym && endpoint) {
        // 如果已选择体育馆和身份，跳转到登录页面
        Taro.reLaunch({
          url: '/packageUser/login/login'
        })
      } else {
        // 否则跳转到体育馆选择页面
        Taro.reLaunch({
          url: '/pages/gym-selection/index'
        })
      }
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