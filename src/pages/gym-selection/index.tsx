import Taro from '@tarojs/taro'
import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import { Image, Button, Loading, Empty } from '@nutui/nutui-react-taro'
import { Location, Phone } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getGymList } from '@/api/dept'
import './index.scss'

interface Gym {
  id: number
  parentId: number
  deptName: string
  orderNum: number
  leader: string
  phone: string
  email: string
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
  remark: string
}

const GymSelectionPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [gyms, setGyms] = useState<Gym[]>([])
  const [loading, setLoading] = useState(true)

  const getData = () => {
    setLoading(true)
    const token = Taro.getStorageSync('token')

    if (endpoint && token) {
      // 如果有endpoint和token，直接跳转到对应的route
      Taro.reLaunch({
        url: endpoint.route
      })
    } else {
      // 否则跳转到端点选择页面
      Taro.navigateTo({
        url: '/pages/entrance/entrance'
      })
    }
    getGymList({deptType: 2}).then(res => {
      console.log('获取到的体育馆数据:', res)
      setGyms(res || [])
      setLoading(false)
    }).catch(err => {
      console.error('获取体育馆列表失败:', err)
      setLoading(false)
    })
  }

  useEffect(() => {
    getData()
  }, [])

  const handleSelectGym = (gym: Gym) => {
    // 选择体育馆后保存到本地存储
    Taro.setStorageSync('selectedGym', gym)

    Taro.showToast({
      title: `已选择${gym.deptName}`,
      icon: 'success'
    })

    // 检查缓存中是否有endpoint和token

  }

  const handleCall = (phone: string) => {
    Taro.makePhoneCall({
      phoneNumber: phone
    })
  }

  if (loading) {
    return (
      <View className="gym-selection-loading">
        <Loading type="spinner" />
        <Text>加载中...</Text>
      </View>
    )
  }

  if (gyms.length === 0) {
    return (
      <View className="gym-selection-empty">
        <Empty description="暂无体育馆信息" image={require('@/assets/images/empty-placeholder.svg')} />
      </View>
    )
  }

  console.log('当前体育馆数量:', gyms.length)
  console.log('加载状态:', loading)

  return (
    <View className="gym-selection-container">
      <View className="gym-selection-header">
        <Text className="header-title">选择体育馆</Text>
        <Text className="header-subtitle">请选择您要预约的体育馆</Text>
      </View>

      <View className="gym-list">
        {gyms.map((gym) => (
          <View key={gym.id} className="gym-card">
            <View className="gym-card-content">
              <Image
                src={gym.imageUrl || require('@/assets/images/default-venue.svg')}
                className="gym-image"
                mode="aspectFill"
                lazyLoad
              />

              <View className="gym-info">
                <View className="gym-header">
                  <Text className="gym-name">{gym.deptName}</Text>
                  <View className="gym-status">
                    <Text className="status-text">
                      {gym.status === 1 ? '营业中' : '暂停营业'}
                    </Text>
                  </View>
                </View>

                {gym.remark && (
                  <Text className="gym-description">{gym.remark}</Text>
                )}

                <View className="gym-address">
                  <Location size={14} color="#666" />
                  <Text className="address-text">{gym.address}</Text>
                </View>

                {gym.leader && (
                  <View className="gym-leader">
                    <Text className="leader-label">负责人：</Text>
                    <Text className="leader-text">{gym.leader}</Text>
                  </View>
                )}

                {gym.email && (
                  <View className="gym-email">
                    <Text className="email-text">邮箱：{gym.email}</Text>
                  </View>
                )}

                <View className="gym-actions">
                  <Button
                    className="call-button"
                    size="small"
                    fill="outline"
                    onClick={() => handleCall(gym.phone)}
                  >
                    <Phone size={14} />
                    <Text>电话</Text>
                  </Button>

                  <Button
                    className="select-button"
                    size="small"
                    type="primary"
                    style={{ backgroundColor: themeColor }}
                    onClick={() => handleSelectGym(gym)}
                  >
                    选择此馆
                  </Button>
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default GymSelectionPage
