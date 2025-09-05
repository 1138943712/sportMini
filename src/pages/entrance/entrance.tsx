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
    // 清除之前的信息
    Taro.removeStorageSync('fromGymSelection');
    Taro.removeStorageSync('selectedIdentity');
    // Taro.removeStorageSync('selectedGym');
    Taro.removeStorageSync('token');

    setEndpoint(selected);

    // 保存选择的身份类型
    Taro.setStorageSync('selectedIdentity', {
      id: selected.id,
      name: selected.name,
      route: selected.route
    });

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

    Taro.navigateTo({
      url: '/packageUser/login/login'
    })
    //   .then(() => {
    //     Taro.showToast({
    //       title: `已选择：${selected.name}`,
    //       icon: 'success',
    //       duration: 1500,
    //     });
    //
    //     // 延迟跳转到首页并清除当前路由栈
    //     setTimeout(() => {
    //       // 检查是否有选择的体育馆，如果有则跳转到首页
    //       const currentGym = Taro.getStorageSync('selectedGym');
    //       if (currentGym) {
    //         // 使用 reLaunch 清除所有页面栈，跳转到首页
    //         Taro.reLaunch({
    //           url: selected.route || '/packageMember/member/member' // 使用身份对应的首页或默认首页
    //         }).catch((error) => {
    //           console.error('跳转到首页失败:', error);
    //         });
    //       }
    //     }, 1000); // 延迟1秒让用户看到成功提示
    //   }).catch((error) => {
    //   console.error('页面跳转失败:', error);
    //   Taro.showToast({
    //     title: '页面跳转失败，请重试',
    //     icon: 'error',
    //     duration: 2000,
    //   });
    // });

    // 保存最后选择的端点名称
    Taro.setStorageSync('lastEndpoint', selected.name);
    setLastSelected(selected.name);
  };

  // 初始化加载
  useEffect(() => {
    // 清除之前的信息（页面加载时清除）
    Taro.removeStorageSync('fromGymSelection');
    Taro.removeStorageSync('selectedIdentity');
    // Taro.removeStorageSync('selectedGym');
    Taro.removeStorageSync('token');

    let last = ''
    try {
      last = Taro.getStorageSync('lastEndpoint')
    } catch (e) {
      last = ''
    }
    if (last) setLastSelected(last)

    // 获取已选择的体育馆（清除后可能为空）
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

    // 监听页面显示事件，检查是否有新选择的体育馆
    const handlePageShow = () => {
      const currentGym = Taro.getStorageSync('selectedGym');
      const currentIdentity = Taro.getStorageSync('selectedIdentity');
      const token = Taro.getStorageSync('token');

      // 如果有选择的体育馆和身份，跳转到首页
      if (currentGym && currentIdentity && token) {
        setTimeout(() => {
          Taro.reLaunch({
            url: currentIdentity.route || '/packageMember/member/member'
          }).catch((error) => {
            console.error('自动跳转到首页失败:', error);
          });
        }, 500);
      }
    };

    // 监听页面显示
    Taro.eventCenter.on('onShow', handlePageShow);

    // 清理监听器
    return () => {
      Taro.eventCenter.off('onShow', handlePageShow);
    };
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
