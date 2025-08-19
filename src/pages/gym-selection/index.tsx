import React, { useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Loading } from '@nutui/nutui-react-taro'
import { useAppStore } from '@/store/app'
import { getUserInfo } from '@/api/user'
import GymSelection from '@/components/GymSelection'
import './index.scss'

const GymSelectionPage = () => {
  const { endpoint } = useAppStore()
  const [loading, setLoading] = useState(true)
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    const checkUserInfo = async () => {
      try {
        const token = Taro.getStorageSync('token')
        console.log('token:', token, endpoint)

        if (!token) {
          // 没有token，显示体育馆选择页面
          setLoading(false)
          return
        }

        // 获取用户信息
        const userInfoRes = await getUserInfo()
        console.log('用户信息:', userInfoRes)

        if (userInfoRes && userInfoRes.id) {
          // 有用户信息，继续往下走
          setUserInfo(userInfoRes)

          if (endpoint && endpoint.route) {
            // 如果有endpoint，跳转到对应的route
            Taro.reLaunch({
              url: endpoint.route
            })
            return
          } else {
            // 没有endpoint，跳转到首页或其他默认页面
            Taro.reLaunch({
              url: '/pages/index/index'
            })
            return
          }
        } else {
          // 没有用户信息，显示体育馆选择页面
          setLoading(false)
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
        // 获取用户信息失败，显示体育馆选择页面
        setLoading(false)
      }
    }

    checkUserInfo()
  }, [endpoint])

  if (loading) {
    return (
      <View className="gym-selection-page">
        <View className="page-container">
          <View className="loading-container">
            <Loading type="spinner" color="var(--nutui-primary-color)" />
            <Text className="loading-text">正在检查用户信息...</Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View className="gym-selection-page">
      <View className="page-container">
        <GymSelection />
      </View>
    </View>
  )
}

export default GymSelectionPage
