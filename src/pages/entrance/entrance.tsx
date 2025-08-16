// src/pages/entrance/index.tsx
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { AtIcon } from 'taro-ui'
import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app' // 全局状态管理
import { endpoints, type Endpoint } from '@/config/endpoints'
import './entrance.scss'

const Entrance = () => {
  // 从全局状态获取当前选择的端
  const { endpoint, setEndpoint } = useAppStore()
  const [lastSelected, setLastSelected] = useState('')
  const [selectedGym, setSelectedGym] = useState<any>(null)



  // 处理端选择
  const handleSelect = (selected: Endpoint) => {
    setEndpoint(selected);

    // 清除从体育馆选择页面跳转的标识
    Taro.removeStorageSync('fromGymSelection');

    Taro.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: selected.color,
      animation: {
        duration: 300,
        timingFunc: 'easeInOut',
      },
    });

    // 检查是否为 TabBar 页面
    if (Taro.getCurrentPages().some((page) => page.route === 'tabBarPageRoute')) {
      Taro.setTabBarStyle({
        color: '#7A7E83',
        selectedColor: selected.color,
        backgroundColor: '#ffffff',
        borderStyle: 'white',
      });
    }

    Taro.vibrateShort({ type: 'light' });
    
    // 添加超时处理的页面跳转
    Promise.race([
      Taro.reLaunch({ url: '/packageUser/login/login' }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('reLaunch timeout')), 5000)
      )
    ]).then(() => {
      Taro.showToast({
        title: `已选择：${selected.name}`,
        icon: 'success',
        duration: 1500,
      });
    }).catch((error) => {
      console.error('页面跳转失败:', error);
      // 如果跳转失败，尝试使用 navigateTo
      Promise.race([
        Taro.navigateTo({ url: '/packageUser/login/login' }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('navigateTo timeout')), 3000)
        )
      ]).then(() => {
        Taro.showToast({
          title: `已选择：${selected.name}`,
          icon: 'success',
          duration: 1500,
        });
      }).catch((navError) => {
        console.error('导航失败:', navError);
        Taro.showToast({
          title: '页面跳转失败，请重试',
          icon: 'error',
          duration: 2000,
        });
      });
    });
    
    // 保存最后选择的端点名称
     Taro.setStorageSync('lastEndpoint', selected.name);
    setLastSelected(selected.name);
  };

  // 初始化加载
  useEffect(() => {
    // 清除从体育馆选择页面跳转的标识（页面加载时清除）
    Taro.removeStorageSync('fromGymSelection');
    
    let last = ''
    try {
      last = Taro.getStorageSync('lastEndpoint')
    } catch (e) {
      last = ''
    }
    if (last) setLastSelected(last)

    // 获取已选择的体育馆
    try {
      const gym = Taro.getStorageSync('selectedGym')
      if (gym) {
        setSelectedGym(gym)
      }
    } catch (e) {
      console.log('获取选择的体育馆失败:', e)
    }

    // 如果已有全局选择，设置导航栏颜色
    if (endpoint) {
      Taro.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: endpoint.color
      })
    }
  }, [])

  return (
    <View className='entrance-container'>
      <View className='header'>
        <Text className='title'>身份选择</Text>
        <Text className='subtitle'>选择身份后，系统主题色将同步更改</Text>

        {selectedGym && (
          <View className='gym-info'>
            <Text className='gym-selected'>已选择体育馆: </Text>
            <Text className='gym-name' style={{
              color: '#29B6F6',
              fontWeight: 'bold'
            }}>
              {selectedGym.deptName}
            </Text>
          </View>
        )}

        {lastSelected && (
          <Text className='hint'>
            上次选择: <Text style={{
            color: endpoints.find(e => e.name === lastSelected)?.color || '#333',
            fontWeight: 'bold'
          }}>
            {lastSelected}
          </Text>
          </Text>
        )}
      </View>

      <View className='endpoint-grid'>
        {endpoints.map(item => (
          <View
            key={item.id}
            className={`endpoint-card ${endpoint?.id === item.id ? 'selected' : ''}`}
            style={{ backgroundColor: item.color }}
            onClick={() => handleSelect(item)}
          >
            <AtIcon
              prefixClass='icon'
              value={item.icon}
              size={60}
              color='white'
            />
            <Text className='endpoint-name'>{item.name}</Text>
            <Text className='endpoint-desc'>{item.description}</Text>

            {endpoint?.id === item.id && (
              <View className='selected-badge'>
                <AtIcon prefixClass='icon' value='check' size={24} color='white' />
              </View>
            )}
          </View>
        ))}
      </View>

      <View className='footer'>
        <Text className='footer-text'>当前系统主题色: </Text>
        {endpoint && (
          <View
            className='color-preview'
            style={{ backgroundColor: endpoint.color }}
          />
        )}
      </View>
    </View>
  )
}

export default Entrance
