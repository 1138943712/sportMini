import React, { useState, useEffect } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'
import { getVenueBookingDetail } from '@/api/venue'
import { getCourseEnrollDetail } from '@/api/course'
import {getOrderDetail} from '@/api/pay'
import { ToPay } from '@nutui/icons-react-taro'


// 订单类型枚举
export enum OrderType {
  COURSE = 'course',
  VENUE = 'venue',
  MEMBER = 'member'
}

// 支付信息接口
export interface PaymentInfoProps {
  orderType: OrderType
  orderNo?: string // 支付订单号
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
  orderNo,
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
      let orderData: any
      let businessId = '' // 默认使用 orderId

      // 如果有支付订单号，优先使用支付订单详情API获取 businessId
      if (orderNo) {
        response = await getOrderDetail({ orderNo })
        if (response) {
          const paymentData = response
          businessId = paymentData.businessId

          // 从支付订单中获取业务详情信息
          const businessInfo = paymentData.info || {}
          // 如果没有业务ID，尝试从支付订单中获取
          console.log('businessId:', businessId, 'paymentData:', businessInfo)

          // 如果 info 中有完整的业务信息，直接使用
          if (businessInfo.title || businessInfo.description) {
            orderData = {
              id: paymentData.id || paymentData.businessId,
              title: businessInfo.title || paymentData.orderTitle || '订单详情',
              description: businessInfo.description || paymentData.orderDesc || '',
              image: businessInfo.image || require('@/assets/images/sports.svg'),
              price: paymentData.payAmount || paymentData.totalAmount || 0,
              originalPrice: paymentData.originalAmount,
              status: paymentData.payStatus || paymentData.status,
              transactionId: paymentData.transactionId || paymentData.payOrderNo,
              businessId: paymentData.businessId,
              ...businessInfo,
              ...paymentData
            }
            setOrderDetail(orderData)
            onOrderDetailChange?.(orderData)
            return
          }
        }
      }

      // 使用 businessId 获取具体业务详情
      if (orderType === OrderType.VENUE) {
        // 获取场地预约详情
        response = await getVenueBookingDetail({ id: parseInt(businessId) })
        if (response ) {
          const venueData = response
          orderData = {
            id: venueData.id,
            title: `${venueData.venueName || '场地预约'}`,
            description: `预约时间：${venueData.reservationDate} ${venueData.startTime}-${venueData.endTime}`,
            image: venueData.venueImage || require('@/assets/images/sports.svg'),
            price: venueData.price || 0,
            status: response.status,
            transactionId: '',
            ...venueData
          }
          setOrderDetail(orderData)
          onOrderDetailChange?.(orderData)
        }
      } else if (orderType === OrderType.COURSE) {
        // 获取课程报名详情
        response = await getCourseEnrollDetail({ id: parseInt(businessId) })
        if (response ) {
          const courseData = response.enrollment
          orderData = {
            id: courseData.id,
            title: courseData.courseName || '课程报名',
            description: `报名时间：${courseData.createTime || ''}`,
            image: courseData.courseImage || require('@/assets/images/sports-course.svg'),
            price: courseData.payAmount || 0,
            status: response.status,
            transactionId: '',
            ...courseData
          }
          setOrderDetail(orderData)
          onOrderDetailChange?.(orderData)
        }
      } else if (orderType === OrderType.MEMBER) {
        console.log('获取会员充值订单详情')
        orderData = {
          id: businessId,
          title: response.orderName,
          description: response.remark,
          image: <ToPay />,
          price: response.amount,
          status: response.paymentStatus,
          transactionId: '',
        }
        console.log('会员充值订单详情:', orderData)
        setOrderDetail(orderData)
        onOrderDetailChange?.(orderData)
        // 获取会员卡详情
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
    if ( orderNo) {
      fetchOrderDetail()
    }
  }, [ orderNo, orderType])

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
