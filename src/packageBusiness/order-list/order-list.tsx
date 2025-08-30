import Taro, { usePullDownRefresh } from '@tarojs/taro'
import React, { useState, useEffect, useCallback } from 'react'
import { View, Text } from '@tarojs/components'
import {
  Cell,
  CellGroup,
  Loading,
  Tag,
  ConfigProvider,
  Tabs,
  TabPane,
  Toast
} from '@nutui/nutui-react-taro'
import {
  ArrowRight
} from '@nutui/icons-react-taro'
import { getMyOrderList } from '@/api/pay'
import useUserStore from '@/store/user'
import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import { PayStatusDesc, PayStatusColor, OrderType, OrderTypeDesc } from '@/enums/common.enum'
import { formatDate } from '@/utils/date'
import { useAppStore } from '@/store/app' // 全局状态管理

import './order-list.scss'


interface OrderRecord {
  id: number
  orderName: string
  orderNo: string
  businessType: number
  paymentStatus: number
  paymentTime: string
  createTime: string
  payAmount?: number
  originalAmount?: number
}

const OrderList = () => {
  const { userInfo } = useUserStore()
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [orderRecords, setOrderRecords] = useState<OrderRecord[]>([])
  const [activeTab, setActiveTab] = useState('0')
  const [pageNum, setPageNum] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const { endpoint } = useAppStore()
  console.log('endpoint', endpoint, useAppStore());


  // 获取URL参数并设置默认tab
  useEffect(() => {
    const instance = Taro.getCurrentInstance()
    const { activeTab: urlActiveTab } = instance.router?.params || {}
    if (urlActiveTab) {
      setActiveTab(urlActiveTab)
    }
  }, [])

  // 获取订单列表
  const fetchOrders = useCallback(async (reset = false, isRefresh = false) => {
    if (!userInfo?.id || (loading && !isRefresh)) return

    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)

      const currentPage = reset ? 1 : pageNum
      const params: any = {
        pageNum: currentPage,
        pageSize: 20
      }

      // 根据选中的tab添加筛选条件
      if (activeTab === '1') {
        params.businessType = OrderType.SPACE // 场地预订
      } else if (activeTab === '2') {
        params.businessType = OrderType.COURSE // 课程报名
      } else if (activeTab === '3') {
        params.businessType = OrderType.MEMBER_RECHARGE // 会员充值（主要类型）
      } else if (activeTab === '4') {
        params.businessType = OrderType.PRODUCT // 商品订单（主要类型）
      }

      let allData: OrderRecord[] = []
      let totalCount = 0

      // 对于会员充值和商品订单类型，需要分别获取多个子类型的数据
      if (activeTab === '3') {
        // 会员充值相关订单
        const rechargeTypes = [OrderType.MEMBER_RECHARGE, OrderType.PARENT_RECHARGE, OrderType.GROUP_RECHARGE]
        for (const type of rechargeTypes) {
          try {
            const response = await getMyOrderList({ ...params, businessType: type })
            if (response && Array.isArray(response.records)) {
              allData = [...allData, ...response.records]
            }
          } catch (error) {
            console.warn(`获取订单类型 ${type} 失败:`, error)
          }
        }
        // 按创建时间排序
        allData.sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime())
      } else if (activeTab === '4') {
        // 商品相关订单
        const productTypes = [OrderType.PRODUCT, OrderType.RENT, OrderType.SALE, OrderType.INTEGRAL]
        for (const type of productTypes) {
          try {
            const response = await getMyOrderList({ ...params, businessType: type })
            if (response && Array.isArray(response.records)) {
              allData = [...allData, ...response.records]
            }
          } catch (error) {
            console.warn(`获取订单类型 ${type} 失败:`, error)
          }
        }
        // 按创建时间排序
        allData.sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime())
      } else {
        // 单一类型或全部订单
        const response = await getMyOrderList(params)
        if (response && Array.isArray(response.records)) {
          allData = response.records
        }
      }

      if (allData.length > 0) {
        if (reset) {
          setOrderRecords(allData)
          setPageNum(2)
        } else {
          setOrderRecords(prev => [...prev, ...allData])
          setPageNum(prev => prev + 1)
        }

        // 判断是否还有更多数据
        setHasMore(allData.length === 20)
      } else {
        if (reset) {
          setOrderRecords([])
        }
        setHasMore(false)
      }
    } catch (error: any) {
      console.error('获取订单列表失败:', error)
      const errorMessage = error?.message || '获取订单列表失败'
      setError(errorMessage)
      Toast.show(errorMessage, {
        content: errorMessage,
        icon: 'fail'
      })
      if (reset) {
        setOrderRecords([])
      }
    } finally {
      setLoading(false)
      setRefreshing(false)
      if (isRefresh) {
        Taro.stopPullDownRefresh()
      }
    }
  }, [userInfo?.id, loading, pageNum, activeTab])

  // 处理订单点击
  const handleOrderClick = useCallback((order: OrderRecord) => {
    try {
      const orderType = order.businessType === OrderType.SPACE ? 'venue' : 'course'
      Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${order.orderNo}&orderType=${orderType}` })
    } catch (error) {
      console.error('页面跳转失败:', error)
      Toast.show({
        content: '页面跳转失败',
        icon: 'fail'
      })
    }
  }, [])

  // 获取订单类型显示文本
  const getOrderTypeText = useCallback((businessType: number) => {
    return OrderTypeDesc[businessType] || '未知类型'
  }, [])

  // 格式化金额显示
  const formatAmount = useCallback((amount?: number) => {
    if (!amount) return '¥0.00'
    return `¥${amount.toFixed(2)}`
  }, [])

  // 重试加载
  const handleRetry = useCallback(() => {
    setError(null)
    fetchOrders(true)
  }, [fetchOrders])

  // 处理tab切换
  const handleTabChange = useCallback((value: string) => {
    setActiveTab(value)
    setPageNum(1)
    setHasMore(true)
    setError(null)
  }, [])

  // 加载更多
  const loadMore = useCallback(() => {
    if (hasMore && !loading && !refreshing) {
      fetchOrders(false)
    }
  }, [hasMore, loading, refreshing, fetchOrders])

  // 下拉刷新
  const onRefresh = useCallback(() => {
    setPageNum(1)
    setHasMore(true)
    fetchOrders(true, true)
  }, [fetchOrders])

  // 使用下拉刷新钩子
  usePullDownRefresh(() => {
    onRefresh()
  })

  useEffect(() => {
    if (userInfo?.id) {
      fetchOrders(true)
    }
  }, [userInfo?.id, activeTab])

  return (
    <View className='order-list-page'>
      {/* 页面标题 */}
      <View className='page-header'>
        <Text className='page-title'>我的订单</Text>
      </View>

      {/* 订单分类tabs */}
      <View className='tabs-container'>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <TabPane title='全部' value='0' />
          {
            // 家长端没有场地预订
            endpoint.name !=='家长端' &&
            <TabPane title='场地预订' value='1' />
          }
          <TabPane title='课程报名' value='2' />
          <TabPane title='会员充值' value='3' />
          <TabPane title='商品订单' value='4' />
        </Tabs>
      </View>

      {/* 订单列表 */}
      <View className='order-list-container'>
        {error && orderRecords.length === 0 ? (
          <View className='error-container'>
            <Text className='error-text'>{error}</Text>
            <View className='retry-button' onClick={handleRetry}>
              <Text className='retry-text'>重试</Text>
            </View>
          </View>
        ) : loading && pageNum === 1 ? (
          <View className='loading-container'>
            <ConfigProvider theme={{
              nutuiLoadingIconSize: '20px'
            }}>
              <Loading type='spinner' />
              <Text>加载中...</Text>
            </ConfigProvider>
          </View>
        ) : orderRecords.length > 0 ? (
          <>
            <CellGroup>
              {orderRecords.map((order) => (
                <Cell
                  key={`${order.id}-${order.orderNo}`}
                  title={
                    <View className='order-title-container'>
                      <Text className='order-name'>{order.orderName}</Text>
                      <Text className='order-type-badge'>{getOrderTypeText(order.businessType)}</Text>
                    </View>
                  }
                  description={
                    <View className='order-desc-container'>
                      <Text className='order-no'>订单号：{order.orderNo}</Text>
                      <Text className='order-time'>{formatDate(order.createTime)}</Text>
                      {order.payAmount && (
                        <Text className='order-amount'>{formatAmount(order.payAmount)}</Text>
                      )}
                    </View>
                  }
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
              ))}
            </CellGroup>

            {/* 加载更多 */}
            {hasMore && (
              <View className='load-more-container' onClick={loadMore}>
                {loading ? (
                  <>
                    <Loading type='spinner'  />
                    <Text className='load-more-text'>加载中...</Text>
                  </>
                ) : (
                  <Text className='load-more-text'>点击加载更多</Text>
                )}
              </View>
            )}

            {!hasMore && orderRecords.length > 0 && (
              <View className='no-more-container'>
                <Text className='no-more-text'>没有更多订单了</Text>
              </View>
            )}
          </>
        ) : (
          <EmptyPlaceholder type='order' />
        )}
      </View>
    </View>
  )
}

export default OrderList
