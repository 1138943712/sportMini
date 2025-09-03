import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import { Button, Popup, Cell, CellGroup } from '@nutui/nutui-react-taro'
import { User, UserAdd, Service, Setting, ArrowRight, Home } from '@nutui/icons-react-taro'
import Taro from '@tarojs/taro'
import { useAppStore } from '@/store/app'
import { endpoints, type Endpoint } from '@/config/endpoints'
import { getGymList } from '@/api/dept'
import './identity-selection.scss'

interface VenueOption {
  id: string
  name: string
  address: string
  distance?: string
  leader?: string
  phone?: string
  imageUrl?: string
}

interface GymData {
  id: number
  parentId: number
  deptName: string
  orderNum: number
  leader: string
  phone: string
  email: string | null
  address: string
  longitude: number
  latitude: number
  imageUrl: string
  deptType: number
  status: number
  deleted: number
  createBy: string
  createTime: string
  updateBy: string
  updateTime: string
  remark: string | null
}

const IdentitySelection: React.FC = () => {
  const [currentVenue, setCurrentVenue] = useState('悦动体育中心(朝阳店)')
  const [showVenuePopup, setShowVenuePopup] = useState(false)
  const [venueOptions, setVenueOptions] = useState<VenueOption[]>([])
  const { setEndpoint } = useAppStore() // 使用 useAppStore 获取 setEndpoint 方法
  const [loading, setLoading] = useState(false)

  // 获取体育馆列表
  const fetchGymList = async () => {
    try {
      setLoading(true)
      const response = await getGymList({
        pageNum: 1,
        pageSize: 20,
        status: 1 // 只获取正常状态的体育馆
      })
      
      if (response) {
        const gyms: VenueOption[] = response.map((gym: GymData) => ({
          id: gym.id.toString(),
          name: gym.deptName,
          address: gym.address || '地址信息待完善',
          distance: '距离未知', // 实际项目中可以根据 longitude 和 latitude 计算
          leader: gym.leader,
          phone: gym.phone,
          imageUrl: gym.imageUrl
        }))
        setVenueOptions(gyms)
        
        // 如果未设置当前场馆，默认选择第一个
        const currentGym = Taro.getStorageSync('selectedGym')
        if (!currentGym && gyms.length > 0) {
          setCurrentVenue(gyms[0].name)
          Taro.setStorageSync('selectedGym', {
            id: gyms[0].id,
            name: gyms[0].name,
            address: gyms[0].address,
            leader: gyms[0].leader,
            phone: gyms[0].phone,
            imageUrl: gyms[0].imageUrl
          })
        }
      }
    } catch (error) {
      console.error('获取体育馆列表失败:', error)
      Taro.showToast({
        title: '获取体育馆列表失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  // 获取身份配置图标
  const getIdentityIcon = (iconName: string) => {
    switch (iconName) {
      case 'user':
        return <User />
      case 'user-add':
        return <UserAdd />
      case 'service':
        return <Service />
      case 'setting':
        return <Setting />
      default:
        return <User />
    }
  }

  // 获取身份配置样式类
  const getIdentityClass = (name: string) => {
    switch (name) {
      case '会员':
        return 'member'
      case '家长':
        return 'parent'
      case '团体':
        return 'group'
      case '教练':
        return 'coach'
      default:
        return 'member'
    }
  }

  // 获取当前选择的场馆信息
  useEffect(() => {
    // 从本地存储获取当前场馆信息
    const venue = Taro.getStorageSync('selectedGym')
    console.log('selectedGym', venue);
    
    if (venue) {
      setCurrentVenue(venue.name || venue.deptName )
    }
    
    // 获取体育馆列表
    fetchGymList()
  }, [])

  // 处理身份选择
  const handleIdentitySelect = (endpoint: Endpoint) => {
    // 使用 setEndpoint 更新全局状态
    setEndpoint(endpoint)
    
    // 保存选择的身份类型
    Taro.setStorageSync('selectedIdentity', {
      id: endpoint.id,
      name: endpoint.name,
      route: endpoint.route
    })

    // 设置导航栏颜色
    Taro.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: endpoint.color,
      animation: {
        duration: 300,
        timingFunc: 'easeInOut',
      },
    })

    // 保存选择的体育馆信息到 selectedGym
    const currentGym = Taro.getStorageSync('selectedGym')
    if (currentGym) {
      Taro.setStorageSync('selectedGym', {
        id: currentGym.id,
        name: currentGym.name,
        address: currentGym.address,
        leader: currentGym.leader,
        phone: currentGym.phone,
        imageUrl: currentGym.imageUrl
      })
    }

    // 跳转到登录页面，不直接跳转到功能页面
    Taro.navigateTo({
      url: '/packageUser/login/login'
    })
  }

  // 切换场馆
  const handleChangeVenue = () => {
    setShowVenuePopup(true)
  }

  // 选择场馆
  const handleSelectVenue = (venue: VenueOption) => {
    setCurrentVenue(venue.name)
    setShowVenuePopup(false)
    // 保存到本地存储
    Taro.setStorageSync('selectedGym', {
      id: venue.id,
      name: venue.name,
      address: venue.address,
      leader: venue.leader,
      phone: venue.phone,
      imageUrl: venue.imageUrl
    })
    Taro.showToast({
      title: `已切换到${venue.name}`,
      icon: 'success'
    })
  }

  // 快速登录（默认会员身份）
  const handleQuickLogin = () => {
    // 设置默认为会员身份
    const memberEndpoint = endpoints.find(ep => ep.name === '会员') || endpoints[0]
    
    // 使用 setEndpoint 更新全局状态
    setEndpoint(memberEndpoint)
    
    // 保存选择的身份信息
    Taro.setStorageSync('selectedIdentity', {
      id: memberEndpoint.id,
      name: memberEndpoint.name,
      route: memberEndpoint.route
    })

    // 设置导航栏颜色
    Taro.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: memberEndpoint.color,
      animation: {
        duration: 300,
        timingFunc: 'easeInOut',
      },
    })

    // 保存选择的体育馆信息到 selectedGym
    const currentGym = Taro.getStorageSync('selectedGym')
    if (currentGym) {
      Taro.setStorageSync('selectedGym', {
        id: currentGym.id,
        name: currentGym.name,
        address: currentGym.address,
        leader: currentGym.leader,
        phone: currentGym.phone,
        imageUrl: currentGym.imageUrl
      })
    }

    // 跳转到登录页面
    Taro.navigateTo({
      url: '/packageUser/login/login'
    })
  }

  return (
    <View className="identity-selection">
      {/* 当前场馆信息 */}
      <View className="current-venue" onClick={handleChangeVenue}>
        <View className="venue-info">
          <Text className="venue-label">当前场馆</Text>
          <Text className="venue-name">{currentVenue}</Text>
        </View>
        <View className="change-venue">
          <ArrowRight size="16" />
        </View>
      </View>

      {/* 身份选择列表 */}
      <View className="identity-options">
        {endpoints.map((endpoint) => (
          <View
            key={endpoint.id}
            className="identity-item"
            onClick={() => handleIdentitySelect(endpoint)}
          >
            <View className={`icon-container ${getIdentityClass(endpoint.name)}`}>
              {getIdentityIcon(endpoint.icon)}
            </View>
            <View className="content">
              <Text className="title">{endpoint.name}</Text>
              <Text className="description">{endpoint.description}</Text>
            </View>
            <View className="arrow">
              <ArrowRight size="16" />
            </View>
          </View>
        ))}
      </View>

      {/* 快速登录按钮 */}
      <View className="quick-login">
        <Button
          className="quick-login-btn"
          onClick={handleQuickLogin}
        >
          快速登录（默认会员）
        </Button>
      </View>

      {/* 场馆选择弹窗 */}
      <Popup
        visible={showVenuePopup}
        position="bottom"
        round
        onClose={() => setShowVenuePopup(false)}
        title="选择体育馆"
      >
        <View style={{ padding: '16px' }}>
          <CellGroup>
          
            {venueOptions.map((venue) => (
              <Cell
                key={venue.id}
                title={venue.name}
                description={`${venue.address}${venue.leader ? ` | 负责人：${venue.leader}` : ''}${venue.phone ? ` | ${venue.phone}` : ''}`}
                onClick={() => handleSelectVenue(venue)}
                style={{
                  borderRadius: '8px',
                  marginBottom: '8px',
                  background: currentVenue === venue.name ? '#f0f8ff' : 'white'
                }}
                extra={
                  <View style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Home size="16" color={currentVenue === venue.name ? '#667eea' : '#999'} />
                    {currentVenue === venue.name && (
                      <Text style={{ color: '#667eea', fontSize: '12px' }}>当前</Text>
                    )}
                    <Text style={{ color: '#999', fontSize: '12px' }}>{venue.distance}</Text>
                  </View>
                }
              />
            ))}
          </CellGroup>
        </View>
      </Popup>
    </View>
  )
}

export default IdentitySelection