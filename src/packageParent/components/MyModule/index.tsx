import Taro from '@tarojs/taro'
import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import {
  Avatar,
  Cell,
  CellGroup,
  Button,
  Divider,
  Loading,
  Tag,
  ConfigProvider
} from '@nutui/nutui-react-taro'
import {
  User,
  Location,
  Service,
  ArrowRight,
  Setting,
  Phone,
  Edit,
  Order,
  Star,
  Notice
} from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import useUserStore from '@/store/user'
import { getMyOrderList } from '@/api/pay'

import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import { PayStatusDesc, PayStatus, PayStatusColor } from '@/enums/common.enum'

import './index.scss'
import { addBaseUrl } from '@/utils/tools'
import { OrderType } from '@/enums/common.enum'
import { formatDate } from '@/utils/date'

interface OrderRecord {
  id: number
  orderName: string
  orderNo: string
  businessType: number
  paymentStatus: number
  paymentTime: string
  createTime: string
}

interface RegistrationRecord {
  id: number
  courseName: string
  childName: string
  enrollDate: string
  status: string
  createTime: string
  orderNo: string
}

const ParentMyModule = () => {
  const { endpoint } = useAppStore()
  const { userInfo, fetchUserInfo, loading } = useUserStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [orderRecords, setOrderRecords] = useState<OrderRecord[]>([])
  const [registrationRecords, setRegistrationRecords] = useState<RegistrationRecord[]>([])
  const [loadingOrders, setLoadingOrders] = useState(false)
  const [loadingRegistrations, setLoadingRegistrations] = useState(false)

  // 获取订单记录
  const fetchOrderRecords = async () => {
    if (!userInfo?.id) return

    setLoadingOrders(true)
    try {
      const response = await getMyOrderList({
        pageNum: 1,
        pageSize: 10,
        businessType: 0 // 所有类型
      })

      if (response && Array.isArray(response.records)) {
        setOrderRecords(response.records)
      } else {
        setOrderRecords([])
      }
    } catch (error) {
      console.error('获取订单记录失败:', error)
      Taro.showToast({
        title: '获取订单记录失败',
        icon: 'none'
      })
      setOrderRecords([])
    } finally {
      setLoadingOrders(false)
    }
  }

  // 获取报名记录
  const fetchRegistrationRecords = async () => {
    if (!userInfo?.id) return

    setLoadingRegistrations(true)
    try {
      const response = await getMyOrderList({
        pageNum: 1,
        pageSize: 10,
        businessType: OrderType.COURSE
      })

      if (response && Array.isArray(response.records)) {
        const registrations: RegistrationRecord[] = response.records.map((item: any) => ({
          id: item.businessId,
          courseName: item.orderName || '未知课程',
          childName: '子女姓名', // 这里需要根据实际API返回的数据调整
          status: item.paymentStatus,
          createTime: formatDate(item.paymentTime),
          orderNo: item.orderNo,
          enrollDate: formatDate(item.createTime)
        }))
        setRegistrationRecords(registrations)
      } else {
        setRegistrationRecords([])
      }
    } catch (error) {
      console.error('获取报名记录失败:', error)
      Taro.showToast({
        title: '获取报名记录失败',
        icon: 'none'
      })
      setRegistrationRecords([])
    } finally {
      setLoadingRegistrations(false)
    }
  }

  // 处理订单点击
  const handleOrderClick = (order: OrderRecord) => {
    // 家长端只处理课程订单
    Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${order.orderNo}&orderType=course` })
  }

  // 处理报名记录点击
  const handleRegistrationClick = (registration: RegistrationRecord) => {
    Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${registration.orderNo}&orderType=course` })
  }

  // 处理编辑资料点击
  const handleEditProfile = () => {
    Taro.navigateTo({ url: '/packageUser/user-profile/user-profile' })
  }

  // 处理订单管理点击
  const handleOrderManagement = () => {
    Taro.navigateTo({ url: '/packageBusiness/order-list/order-list' })
  }

  // 处理我的报名点击
  const handleMyRegistration = () => {
    Taro.navigateTo({ url: '/packageParent/my-registration/index' })
  }

  // 处理通知设置点击
  const handleNotificationSettings = () => {
    Taro.navigateTo({ url: '/packageParent/notification-settings/index' })
  }

  // 处理身份选择点击
  const handleIdentitySelection = () => {
    Taro.navigateTo({
      url: '/packageBusiness/identity-selection/identity-selection'
    })
  }

  useEffect(() => {
    fetchUserInfo()
  }, [])

  useEffect(() => {
    if (userInfo?.id) {
      fetchOrderRecords()
      fetchRegistrationRecords()
    }
  }, [userInfo?.id])

  if (loading) {
    return (
      <View className='parent-my-module-loading'>
        <Loading type='spinner' />
        <Text>加载中...</Text>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className='parent-my-module'>
        {/* 用户基础信息 */}
        <View className='user-info-section'>
          <View className='user-info-card'>
            <View className='user-avatar-section'>
              <Avatar
                size='large'
                src={userInfo?.avatar ? addBaseUrl(userInfo.avatar) : ''}
                icon={<User />}
              />
              <View className='user-basic-info'>
                <Text className='user-name'>
                  {userInfo?.nickname || '未设置昵称'}
                </Text>
                <Text className='user-phone'>
                  <Phone size={14} color='#999' />
                  {userInfo?.phoneNumber || userInfo?.phone || '未绑定手机号'}
                </Text>
              </View>
              <View className='edit-btn' onClick={handleEditProfile}>
                <Edit size={20} color={themeColor} />
              </View>
            </View>
          </View>
        </View>

        {/* 功能菜单 */}
        <View className='function-menu-section'>
          <View className='section-header'>
            <Text className='section-title'>功能菜单</Text>
          </View>

          <CellGroup>
            <Cell
              title='订单管理'
              description='查看和管理所有订单'
              onClick={handleOrderManagement}
            >
              <Order size={20} color={themeColor} />
            </Cell>
            <Cell
              title='身份选择'
              description='切换会员、家长、团体、教练身份'
              onClick={handleIdentitySelection}
            >
              <User size={20} color={themeColor} />
            </Cell>
            <Cell
              title='通知设置'
              description='管理报名和充值通知'
              onClick={handleNotificationSettings}
            >
              <Notice size={20} color={themeColor} />
            </Cell>
          </CellGroup>
        </View>

        {/* 最近订单 */}
        <View className='section'>
          <View className='section-header'>
            <Text className='section-title'>最近订单</Text>
            <View className='section-more' onClick={handleOrderManagement}>
              <Text className='more-text'>查看更多</Text>
              <ArrowRight size={14} color='#999' />
            </View>
          </View>

          <CellGroup>
            {loadingOrders ? (
              <View className='loading-container'>
                <ConfigProvider theme={{
                  nutuiLoadingIconSize: '20px'
                }}>
                  <Loading type='spinner' />
                  <Text>加载中...</Text>
                </ConfigProvider>
              </View>
            ) : orderRecords.length > 0 ? (
              orderRecords.slice(0, 3).map((order) => (
                <Cell
                  key={order.id}
                  title={order.orderName}
                  description={`订单号：${order.orderNo} | ${formatDate(order.createTime)}`}
                  extra={
                    <>
                      <Tag color={PayStatusColor[order.paymentStatus]}>
                        {PayStatusDesc[order.paymentStatus]}
                      </Tag>
                      <ArrowRight />
                    </>
                  }
                  onClick={() => handleOrderClick(order)}
                />
              ))
            ) : (
              <EmptyPlaceholder type='order' />
            )}
          </CellGroup>
        </View>

        {/* 最近报名 */}
        {/*<View className='section'>*/}
        {/*  <View className='section-header'>*/}
        {/*    <Text className='section-title'>最近报名</Text>*/}
        {/*    <View className='section-more' onClick={handleMyRegistration}>*/}
        {/*      <Text className='more-text'>查看更多</Text>*/}
        {/*      <ArrowRight size={14} color='#999' />*/}
        {/*    </View>*/}
        {/*  </View>*/}

        {/*  <CellGroup>*/}
        {/*    {loadingRegistrations ? (*/}
        {/*      <View className='loading-container'>*/}
        {/*        <ConfigProvider theme={{*/}
        {/*          nutuiLoadingIconSize: '20px'*/}
        {/*        }}>*/}
        {/*          <Loading type='spinner' />*/}
        {/*          <Text>加载中...</Text>*/}
        {/*        </ConfigProvider>*/}
        {/*      </View>*/}
        {/*    ) : registrationRecords.length > 0 ? (*/}
        {/*      registrationRecords.slice(0, 3).map((registration) => (*/}
        {/*        <Cell*/}
        {/*          key={registration.id}*/}
        {/*          title={registration.courseName}*/}
        {/*          description={`报名日期：${registration.enrollDate}`}*/}
        {/*          extra={*/}
        {/*            <>*/}
        {/*              <Tag color={PayStatusColor[registration.status]}>*/}
        {/*                {PayStatusDesc[registration.status]}*/}
        {/*              </Tag>*/}
        {/*              <ArrowRight />*/}
        {/*            </>*/}
        {/*          }*/}
        {/*          onClick={() => handleRegistrationClick(registration)}*/}
        {/*        />*/}
        {/*      ))*/}
        {/*    ) : (*/}
        {/*      <EmptyPlaceholder type='enroll' />*/}
        {/*    )}*/}
        {/*  </CellGroup>*/}
        {/*</View>*/}
      </View>
    </ConfigProvider>
  )
}

export default ParentMyModule
