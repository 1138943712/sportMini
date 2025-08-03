import React, { useEffect } from 'react'
import Taro, { useDidShow, useDidHide } from '@tarojs/taro'
// 全局样式
import './app.scss'
import { useAppStore } from './store/app'
import useUserStore from './store/user'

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
  const { fetchUserInfo } = useUserStore()
  const { endpoint } = useAppStore()

  // 可以使用所有的 React Hooks
  useEffect(() => {
    // 检查是否有token，如果有则自动登录
    const checkAutoLogin = async () => {
      try {
        const token = Taro.getStorageSync('token')
        if (token && endpoint) {
          // 获取当前页面路径
          const pages = Taro.getCurrentPages()
          const currentPage = pages[pages.length - 1]
          const currentRoute = currentPage?.route
          
          // 只有在入口页面或登录页面时才自动跳转
          if (currentRoute === 'pages/entrance/entrance' || currentRoute === 'pages/login/login') {
            // 获取用户信息
            await fetchUserInfo()
            // 跳转到用户选择的端点页面
            Taro.reLaunch({ url: endpoint.route })
          }
        }
      } catch (error) {
        console.error('自动登录失败:', error)
      }
    }
    
    // 延迟执行，确保页面已经加载
    setTimeout(checkAutoLogin, 100)
  }, [endpoint])

  // 对应 onShow
  useDidShow(() => {})

  // 对应 onHide
  useDidHide(() => {})

  return props.children
}

export default App
