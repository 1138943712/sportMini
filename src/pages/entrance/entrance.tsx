// src/pages/entrance/index.tsx
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { AtIcon } from 'taro-ui'
import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app' // 全局状态管理
import './entrance.scss'

// 定义端点类型
interface Endpoint {
  id: number
  name: string
  color: string
  icon: string
  description: string
  route: string
}

const Entrance = () => {
  // 从全局状态获取当前选择的端
  const { endpoint, setEndpoint } = useAppStore()
  const [lastSelected, setLastSelected] = useState('')
  const [selectedGym, setSelectedGym] = useState<any>(null)

  // 端点配置数据
  const endpoints: Endpoint[] = [
    {
      id: 1,
      name: '会员端',
      color: '#29B6F6',
      icon: 'user',
      description: '管理会员信息、预约服务',
      route: '/pages/member/member'
    },
    {
      id: 2,
      name: '家长端',
      color: '#FFB74D',
      icon: 'home',
      description: '查看孩子课程、消费记录',
      route: '/pages/parent/parent'
    },
    // {
    //   id: 3,
    //   name: '团体端',
    //   color: '#FF8A65',
    //   icon: 'group',
    //   description: '团队预约、团体活动管理',
    //   route: '/pages/group/group'
    // },
    // {
    //   id: 4,
    //   name: '员工端',
    //   color: '#2196F3',
    //   icon: 'user-add',
    //   description: '员工管理、服务记录',
    //   route: '/pages/staff/staff'
    // },
    // {
    //   id: 5,
    //   name: '教练端',
    //   color: '#3F51B5',
    //   icon: 'star',
    //   description: '课程安排、学员管理',
    //   route: '/pages/coach/coach'
    // },
  ]

  // 处理端选择
  const handleSelect = (selected: Endpoint) => {
    setEndpoint(selected);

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
    Taro.reLaunch({ url: '/pages/login/login' })
    Taro.showToast({
      title: `已选择：${selected.name}`,
      icon: 'success',
      duration: 1500,
    });

    Taro.setStorageSync('lastEndpoint', selected.name);
    setLastSelected(selected.name);
  };

  // 初始化加载
  useEffect(() => {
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
