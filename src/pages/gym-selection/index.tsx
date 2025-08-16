import Taro from '@tarojs/taro'
import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import { Image, Button, Loading } from '@nutui/nutui-react-taro'
import { Location, Phone } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getGymList } from '@/api/dept'
import EmptyPlaceholder from '@/components/EmptyPlaceholder'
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
    console.log('token:', token,endpoint);



    if (endpoint && token) {
      // 如果有endpoint和token，直接跳转到对应的route
      Taro.reLaunch({
        url: endpoint.route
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
    // 设置从体育馆选择页面跳转的标识，避免触发自动重定向
    Taro.setStorageSync('fromGymSelection', true)
    // 清除已进入应用标识，确保下次进入时可以正常重定向
    Taro.removeStorageSync('hasEnteredApp')

    Taro.showToast({
      title: `已选择${gym.deptName}`,
      icon: 'success'
    })
    
    // 添加超时处理的页面跳转
    Promise.race([
      Taro.navigateTo({ url: '/pages/entrance/entrance' }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('navigateTo timeout')), 3000)
      )
    ]).catch((error) => {
      console.error('页面跳转失败:', error);
      // 如果跳转失败，尝试使用 reLaunch
      Promise.race([
        Taro.reLaunch({ url: '/pages/entrance/entrance' }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('reLaunch timeout')), 5000)
        )
      ]).catch((reLaunchError) => {
        console.error('重定向失败:', reLaunchError);
        Taro.showToast({
          title: '页面跳转失败，请重试',
          icon: 'error',
          duration: 2000,
        });
      });
    });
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
        <EmptyPlaceholder description="暂无体育馆信息" />
      </View>
    )
  }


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
