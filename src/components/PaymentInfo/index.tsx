import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'
import { getVenueBookingDetail } from '@/api/venue'
import { getCourseEnrollDetail } from '@/api/course'

// 订单类型枚举
export enum OrderType {
  COURSE = 'course',
  VENUE = 'venue'
}

// 支付信息接口
export interface PaymentInfoProps {
  orderType: OrderType
  orderId: string
  onOrderDetailChange?: (orderDetail: OrderDetail | null) => void
  onLoadingChange?: (loading: boolean) => void
  onErrorChange?: (error: string | null) => void
}

// 订单详情数据接口
export interface OrderDetail {
  id: number
  title: string
  description: string
  image: string
  price: number
  originalPrice?: number
  status: number
  transactionId: string

}

const PaymentInfo: React.FC<PaymentInfoProps> = ({
  orderType,
  orderId,
  onOrderDetailChange,
  onLoadingChange,
  onErrorChange
}) => {
  const [orderDetail, setOrderDetail] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // 获取订单详情数据
  const fetchOrderDetail = async () => {
    try {
      setLoading(true)
      onLoadingChange?.(true)
      setError(null)
      onErrorChange?.(null)

      let response: any

      if (orderType === OrderType.VENUE) {
        // 获取场地预约详情
        response = await getVenueBookingDetail({ id: parseInt(orderId) })
        if (response ) {
          const venueData = response
          const orderData = {
            id: venueData.id,
            title: `${venueData.venueName || '场地预约'}`,
            description: `预约时间：${venueData.reservationDate} ${venueData.startTime}-${venueData.endTime}`,
            image: venueData.venueImage || require('@/assets/images/sports.svg'),
            price: venueData.price || 0,
            status: venueData.status,
            transactionId: venueData.transactionId
          }
          setOrderDetail(orderData)
          onOrderDetailChange?.(orderData)
        }
      } else if (orderType === OrderType.COURSE) {
        // 获取课程报名详情
        response = await getCourseEnrollDetail({ id: parseInt(orderId) })
        if (response ) {
          const courseData = response.enrollment  
          const orderData = {
            id: courseData.id,
            title: courseData.courseName || '课程报名',
            description: `报名时间：${courseData.createTime || ''}`,
            image: courseData.courseImage || require('@/assets/images/sports-course.svg'),
            price: courseData.payAmount || 0,
            status: courseData.status,
            transactionId: courseData.transactionId,

          }
          setOrderDetail(orderData)
          onOrderDetailChange?.(orderData)
        }
      }
    } catch (err) {
      console.error('获取订单详情失败:', err)
      const errorMsg = '获取订单详情失败，请重试'
      setError(errorMsg)
      onErrorChange?.(errorMsg)
      Taro.showToast({
        title: '获取订单详情失败',
        icon: 'error'
      })
    } finally {
      setLoading(false)
      onLoadingChange?.(false)
    }
  }

  // 组件挂载时获取数据
  useEffect(() => {
    if (orderId) {
      fetchOrderDetail()
    }
  }, [orderId, orderType])

  // 获取订单类型显示文本
  const getOrderTypeText = (type: OrderType) => {
    switch (type) {
      case OrderType.COURSE:
        return '课程'
      case OrderType.VENUE:
        return '场地预约'
      default:
        return '订单'
    }
  }

  // 获取订单类型样式类名
  const getOrderTypeClass = (type: OrderType) => {
    switch (type) {
      case OrderType.COURSE:
        return 'order-type-course'
      case OrderType.VENUE:
        return 'order-type-venue'
      default:
        return 'order-type-default'
    }
  }

  // 获取订单状态文本
  const getStatusText = (status: number, type: OrderType) => {
    if (type === OrderType.VENUE) {
      switch (status) {
        case 0: return '待支付'
        case 1: return '已支付'
        case 2: return '已取消'
        case 3: return '已完成'
        default: return '未知状态'
      }
    } else {
      switch (status) {
        case 0: return '待支付'
        case 1: return '已报名'
        case 2: return '已取消'
        case 3: return '已完成'
        default: return '未知状态'
      }
    }
  }

  // 加载状态
  if (loading) {
    return (
      <View className='payment-info loading'>
        <Text>加载中...</Text>
      </View>
    )
  }

  // 错误状态
  if (error || !orderDetail) {
    return (
      <View className='payment-info error'>
        <Text>{error || '订单详情不存在'}</Text>
      </View>
    )
  }

  return (
    <View className='payment-info'>
      {/* 订单类型标签 */}
      <View className={`order-type-tag ${getOrderTypeClass(orderType)}`}>
        <Text className='order-type-text'>{getOrderTypeText(orderType)}</Text>
      </View>

      {/* 订单信息卡片 */}
      <View className='order-card'>
        {/* 订单图片 */}
        <View className='order-image-container'>
          <Image
            className='order-image'
            src={orderDetail.image}
            mode='aspectFill'
          />
        </View>

        {/* 订单详情 */}
        <View className='order-details'>
          <Text className='order-title'>{orderDetail.title}</Text>
          <Text className='order-description'>{orderDetail.description}</Text>

          {/* 订单状态 */}
          <View className='status-container'>
            <Text className='status-text'>状态：{getStatusText(orderDetail.status, orderType)}</Text>
          </View>

          {/* 价格信息 */}
          <View className='price-container'>
            <Text className='current-price'>¥{orderDetail.price.toFixed(2)}</Text>
            {orderDetail.originalPrice && orderDetail.originalPrice > orderDetail.price && (
              <Text className='original-price'>¥{orderDetail.originalPrice.toFixed(2)}</Text>
            )}
          </View>
        </View>
      </View>
    </View>
  )
}

export default PaymentInfo
