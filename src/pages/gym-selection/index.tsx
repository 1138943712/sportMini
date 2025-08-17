import React, { useEffect } from 'react'
import Taro from '@tarojs/taro'

import { useAppStore } from '@/store/app'
import { View } from '@tarojs/components'
import GymSelection from '@/components/GymSelection'
import './index.scss'

const GymSelectionPage = () => {
  const { endpoint } = useAppStore()

  useEffect(()=> {
     const token = Taro.getStorageSync('token')
    console.log('token:', token, endpoint)

    if (endpoint && token) {
      // 如果有endpoint和token，直接跳转到对应的route
      Taro.reLaunch({
        url: endpoint.route
      })
      return
    }
  }, [endpoint])
  return (
    <View className="gym-selection-page">
      <View className="page-container">
        <GymSelection />
      </View>
    </View>
  )
}

export default GymSelectionPage
