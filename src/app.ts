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
        const currentEndpoint = endpoint || Taro.getStorageSync('endpoint')
        if (token && currentEndpoint) {
          // 获取当前页面路径
          const pages = Taro.getCurrentPages()
          const currentPage = pages[pages.length - 1]
          console.log('currentPage', currentPage);

          
          const currentRoute = currentPage?.route
          
          // 检查是否是首次进入应用（通过检查是否有hasEnteredApp标识）
          const hasEnteredApp = Taro.getStorageSync('hasEnteredApp')
          // 检查是否是从体育馆选择页面跳转过来的
          const fromGymSelection = Taro.getStorageSync('fromGymSelection')
          
          // 只有在入口页面或登录页面时，且是首次进入应用时，且不是从体育馆选择页面跳转过来的才自动跳转
          if ((currentRoute === 'pages/entrance/entrance' || currentRoute === 'pages/login/login') && !hasEnteredApp && !fromGymSelection) {
            try {
              // 获取用户信息
              await fetchUserInfo()
              // 设置已进入应用标识
              Taro.setStorageSync('hasEnteredApp', true)
              
              // 验证路由是否有效
              if (currentEndpoint.route && currentEndpoint.route.trim()) {
                // 跳转到用户选择的端点页面，添加超时处理
                await Promise.race([
                  Taro.reLaunch({ url: currentEndpoint.route }),
                  new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('reLaunch timeout')), 5000)
                  )
                ])
              } else {
                console.error('无效的端点路由:', currentEndpoint)
                // 如果路由无效，跳转到入口页面
                Taro.reLaunch({ url: '/pages/entrance/entrance' })
              }
            } catch (reLaunchError) {
              console.error('页面跳转失败:', reLaunchError)
              // 如果跳转失败，尝试使用 navigateTo（也添加超时处理）
              try {
                await Promise.race([
                  Taro.navigateTo({ url: currentEndpoint.route }),
                  new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('navigateTo timeout')), 3000)
                  )
                ])
              } catch (navigateError) {
                console.error('导航失败，跳转到入口页面:', navigateError)
                // 最后的备选方案，直接跳转到入口页面（不使用超时）
                try {
                  await Taro.reLaunch({ url: '/pages/entrance/entrance' })
                } catch (finalError) {
                  console.error('最终跳转也失败:', finalError)
                  // 如果连入口页面都跳转失败，则不做任何操作，让用户手动操作
                }
              }
            }
          }
        }
      } catch (error) {
        console.error('自动登录失败:', error)
      }
    }
    
    // 延迟执行，确保页面已经加载
    setTimeout(checkAutoLogin, 100)
  }, []) // 移除 endpoint 依赖，避免重复触发

  // 对应 onShow
  useDidShow(() => {})

  // 对应 onHide
  useDidHide(() => {})

  return props.children
}

export default App
