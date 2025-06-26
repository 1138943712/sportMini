import React, { useEffect } from 'react'
import Taro, { useDidShow, useDidHide } from '@tarojs/taro'
// 全局样式
import './app.scss'
import { useAppStore } from './store/app'

// 初始化全局状态
const appStore = useAppStore
Taro.getStorage({
  key: 'app-storage',
  success: (res) => {
    if (res.data.endpoint) {
      const endpoint = res.data.endpoint
      // 设置导航栏颜色
      Taro.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: endpoint.color
      })

      // 设置tabBar颜色
      Taro.setTabBarStyle({
        color: '#7A7E83',
        selectedColor: endpoint.color,
        backgroundColor: '#ffffff'
      })
    }
  }
})

function App(props) {
  // 可以使用所有的 React Hooks
  useEffect(() => {})

  // 对应 onShow
  useDidShow(() => {})

  // 对应 onHide
  useDidHide(() => {})

  return props.children
}

export default App
