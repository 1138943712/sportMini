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
  Edit
} from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import useUserStore from '@/store/user'
import { getVenueBookingList } from '@/api/venue'
import { getCourseEnrollList } from '@/api/course'
import { getMyOrderList } from '@/api/pay'

import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import { PayStatusDesc, PayStatus, PayStatusColor } from '@/enums/common.enum'

import './index.scss'
import { addBaseUrl } from '@/utils/tools'
import { OrderType } from '@/enums/common.enum'
import { formatDate } from '@/utils/date'


interface BookingRecord {
  id: number
  venueName: string
  bookingDate: string
  timeSlot: string
  status: string
  statusName: string
  createTime: string
  orderNo: string

}

interface EnrollRecord {
  id: number
  courseName: string
  enrollDate: string
  status: string
  statusName: string
  createTime: string
  endTime: string
  orderNo: string

}

interface OrderRecord {
  id: number
  orderName: string
  orderNo: string
  businessType: number
  paymentStatus: number
  paymentTime: string
  createTime: string
}

const MyComponent = () => {
  const { endpoint } = useAppStore()
  const { userInfo, fetchUserInfo, loading } = useUserStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [bookingRecords, setBookingRecords] = useState<BookingRecord[]>([])
  const [enrollRecords, setEnrollRecords] = useState<EnrollRecord[]>([])
  const [orderRecords, setOrderRecords] = useState<OrderRecord[]>([])
  const [loadingBookings, setLoadingBookings] = useState(false)
  const [loadingEnrolls, setLoadingEnrolls] = useState(false)
  const [loadingOrders, setLoadingOrders] = useState(false)

  // 获取用户预约记录
  const fetchBookingRecords = async () => {
    if (!userInfo?.id) return

    setLoadingBookings(true)
    try {
      const response = await getMyOrderList({
        pageNum: 1,
        pageSize: 10,
        businessType: OrderType.SPACE,
      })

      if (response?.records) {
        // 转换API返回的数据格式为组件需要的格式
        const bookings: BookingRecord[] = response?.records.map((item: any) => ({
          id: item.businessId,
          venueName: item.orderName || '未知场地',
          bookingDate: item.paymentTime || '',
          status: item.paymentStatus ,
          createTime: formatDate(item.createTime),
          orderNo: item.orderNo,

        }))
        setBookingRecords(bookings)
      } else {
        setBookingRecords([])
      }
    } catch (error) {
      console.error('获取预约记录失败:', error)
      Taro.showToast({
        title: '获取预约记录失败',
        icon: 'none'
      })
      setBookingRecords([])
    } finally {
      setLoadingBookings(false)
    }
  }

  // 获取用户报名记录
  const fetchEnrollRecords = async () => {
    if (!userInfo?.id) return

    setLoadingEnrolls(true)
    try {
     const response = await getMyOrderList({
        pageNum: 1,
        pageSize: 10,
        businessType: OrderType.COURSE,
      })

      if (response && Array.isArray(response.records)) {
        // 转换API返回的数据格式为组件需要的格式
        const enrolls: EnrollRecord[] = response.records.map((item: any) => ({
          id: item.businessId,
          courseName: item.orderName || '未知课程',
          status: item.paymentStatus,
          createTime: formatDate(item.createTime),
          orderNo: item.orderNo,

        }))
        setEnrollRecords(enrolls)
      } else {
        setEnrollRecords([])
      }
    } catch (error) {
      console.error('获取报名记录失败:', error)
      Taro.showToast({
        title: '获取报名记录失败',
        icon: 'none'
      })
      setEnrollRecords([])
    } finally {
      setLoadingEnrolls(false)
    }
  }

  // 处理预约记录点击
  const handleBookingClick = (booking: BookingRecord) => {
      Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${booking.orderNo}&orderType=venue` })

  }

  // 处理报名记录点击
  const handleEnrollClick = (enroll: EnrollRecord) => {
    Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${enroll.orderNo}&orderType=course` })

  }

  // 获取所有订单记录
  const fetchAllOrders = async () => {
    if (!userInfo?.id) return

    setLoadingOrders(true)
    try {
      const response = await getMyOrderList({
        pageNum: 1,
        pageSize: 10,
        businessType: '' // 所有类型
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

  // 处理订单记录点击
  const handleOrderClick = (order: OrderRecord) => {
    const orderType = order.businessType === OrderType.SPACE ? 'venue' : 'course'
    Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${order.orderNo}&orderType=${orderType}` })
  }

  // 处理设置点击
  const handleSettingsClick = () => {
    Taro.showToast({
      title: '设置功能开发中',
      icon: 'none'
    })
  }

  // 处理编辑资料点击
  const handleEditProfile = () => {
    Taro.navigateTo({ url: '/packageUser/user-profile/user-profile' })

  }

  useEffect(() => {
    fetchUserInfo()
  }, [])

  useEffect(() => {
    if (userInfo?.id) {
      fetchBookingRecords()
      fetchEnrollRecords()
      fetchAllOrders()
    }
  }, [userInfo?.id])

  if (loading) {
    return (
      <View className='my-component-loading'>
        <Loading type='spinner' />
        <Text>加载中...</Text>
      </View>
    )
  }
  const handleIdentityClick = () => {
    Taro.navigateTo({
      url: '/packageBusiness/identity-selection/identity-selection'
    })
  }

  return (
    <View className='my-component'>
      {/* 用户基础信息 */}
      <View className='user-info-section'>
        <View className='user-info-card'>
          <View className='user-avatar-section'>
            <Avatar
              size='large'
              src={ userInfo?.avatar ? addBaseUrl(userInfo.avatar) : '' }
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

      {/* 我的预约 */}
      <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>我的预约</Text>
          <View
            className='section-more'
            onClick={() => Taro.navigateTo({ url: '/packageBusiness/order-list/order-list?activeTab=1' })}
          >
            <Text className='more-text'>查看更多</Text>
            <ArrowRight size={14} color='#999' />
          </View>
        </View>

        <CellGroup>
          {loadingBookings ? (
            <View className='loading-container'>
                       <ConfigProvider theme={{
                nutuiLoadingIconSize: '20px'
              }}>
                <Loading type='spinner' />
                <Text>加载中...</Text>
              </ConfigProvider>
            </View>
          ) : bookingRecords.length > 0 ? (
            bookingRecords.slice(0, 3).map((booking) => (
              <Cell
                key={booking.id}
                title={booking.venueName}
                description={`${booking.createTime} `}
                extra={
                  <>
                    <Tag

                      color={PayStatusColor[booking.status]}
                    >
                      {PayStatusDesc[booking.status]}
                    </Tag>
                    <ArrowRight />
                  </>
                }

                onClick={() => handleBookingClick(booking)}
              />
            ))
          ) : (
            <EmptyPlaceholder type='booking' />
          )}
        </CellGroup>
      </View>

      {/* 我的报名 */}
      <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>我的报名</Text>
          <View
            className='section-more'
            onClick={() => Taro.navigateTo({ url: '/packageBusiness/order-list/order-list?activeTab=2' })}
          >
            <Text className='more-text'>查看更多</Text>
            <ArrowRight size={14} color='#999' />
          </View>
        </View>

        <CellGroup>
          {loadingEnrolls ? (
            <View className='loading-container'>
              <ConfigProvider theme={{
                nutuiLoadingIconSize: '20px'
              }}>
                <Loading type='spinner' />
                <Text>加载中...</Text>
              </ConfigProvider>
            </View>
          ) : enrollRecords.length > 0 ? (
            enrollRecords.slice(0, 3).map((enroll) => (
              <Cell
                key={enroll.id}
                title={enroll.courseName}
                description={`报名日期：${enroll?.createTime}`}
                extra={
                  <>
                    <Tag

                      color={PayStatusColor[enroll.status]}
                    >
                      {PayStatusDesc[enroll.status]}
                    </Tag>
                    <ArrowRight />
                  </>
                }

                onClick={() => handleEnrollClick(enroll)}
              />
            ))
          ) : (
            <EmptyPlaceholder type='enroll' />
          )}
        </CellGroup>
      </View>

      {/* 我的订单 */}
      <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>我的订单</Text>
          <View
            className='section-more'
            onClick={() => Taro.navigateTo({ url: '/packageBusiness/order-list/order-list' })}
          >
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
                    <Tag
                      color={PayStatusColor[order.paymentStatus]}
                    >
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

      {/* 其他功能 */}
      {/* <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>其他</Text>
        </View>

        <CellGroup>
          <Cell
            title='设置'
            icon={<Setting />}
            isLink
            onClick={handleSettingsClick}
          />
        </CellGroup>
      </View> */}
      {/* 身份选择 */}
      <View className='section'>
        <View className='section-header'>
          <Text className='section-title'>身份选择</Text>
        </View>
          <CellGroup>
          <Cell
            title='身份选择'
            description='切换会员、家长、团体、教练身份'
            onClick={handleIdentityClick}
          />
        </CellGroup>
      </View>
    </View>
  )
}

export default MyComponent
