import Taro from '@tarojs/taro'
import React, { useState, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import {
  Tabs,
  TabPane,
  Cell,
  CellGroup,
  Button,
  Loading,
  Tag,
  ConfigProvider,
  SearchBar,
  Empty
} from '@nutui/nutui-react-taro'
import {
  ArrowRight,
  Search,
  Filter,
  Order,
  Calendar
} from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import useUserStore from '@/store/user'
import { getMyOrderList } from '@/api/pay'

import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import { PayStatusDesc, PayStatus, PayStatusColor } from '@/enums/common.enum'

import './index.scss'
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
  amount?: number
}

const OrderManagementPage = () => {
  const { endpoint } = useAppStore()
  const { userInfo } = useUserStore()
  const themeColor = endpoint?.color || '#29B6F6'

  const [activeTab, setActiveTab] = useState('all')
  const [orderRecords, setOrderRecords] = useState<OrderRecord[]>([])
  const [filteredOrders, setFilteredOrders] = useState<OrderRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [pageNum, setPageNum] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  // 获取订单列表
  const fetchOrderList = async (page = 1, reset = false) => {
    if (!userInfo?.id) return

    setLoading(true)
    try {
      const params: any = {
        pageNum: page,
        pageSize: 20
      }

      // 根据tab筛选业务类型
      if (activeTab === 'course') {
        params.businessType = OrderType.COURSE
      }

      const response = await getMyOrderList(params)

      if (response && Array.isArray(response.records)) {
        const newOrders = response.records.map((item: any) => ({
          id: item.businessId || item.id,
          orderName: item.orderName || '未知订单',
          orderNo: item.orderNo,
          businessType: item.businessType,
          paymentStatus: item.paymentStatus,
          paymentTime: item.paymentTime,
          createTime: item.createTime,
          amount: item.amount || 0
        }))

        if (reset || page === 1) {
          setOrderRecords(newOrders)
        } else {
          setOrderRecords(prev => [...prev, ...newOrders])
        }

        setHasMore(newOrders.length === 20)
      } else {
        if (reset || page === 1) {
          setOrderRecords([])
        }
        setHasMore(false)
      }
    } catch (error) {
      console.error('获取订单列表失败:', error)
      Taro.showToast({
        title: '获取订单列表失败',
        icon: 'none'
      })
      if (reset || page === 1) {
        setOrderRecords([])
      }
    } finally {
      setLoading(false)
    }
  }

  // 搜索订单
  const handleSearch = (value: string) => {
    setSearchValue(value)
    if (!value.trim()) {
      setFilteredOrders(orderRecords)
      return
    }

    const filtered = orderRecords.filter(order => 
      order.orderName.toLowerCase().includes(value.toLowerCase()) ||
      order.orderNo.toLowerCase().includes(value.toLowerCase())
    )
    setFilteredOrders(filtered)
  }

  // 处理tab切换
  const handleTabChange = (value: string) => {
    setActiveTab(value)
    setPageNum(1)
    setSearchValue('')
  }

  // 处理订单点击
  const handleOrderClick = (order: OrderRecord) => {
    // 家长端只处理课程订单
    Taro.navigateTo({ 
      url: `/packageBusiness/pay/pay?orderNo=${order.orderNo}&orderType=course` 
    })
  }

  // 加载更多
  const handleLoadMore = () => {
    if (!loading && hasMore) {
      const nextPage = pageNum + 1
      setPageNum(nextPage)
      fetchOrderList(nextPage, false)
    }
  }

  // 获取订单状态文本
  const getStatusText = (status: number) => {
    return PayStatusDesc[status] || '未知状态'
  }

  // 获取订单状态颜色
  const getStatusColor = (status: number) => {
    return PayStatusColor[status] || '#999'
  }

  // 获取业务类型文本
  const getBusinessTypeText = (type: number) => {
    switch (type) {
      case OrderType.COURSE:
        return '课程'
      default:
        return '其他'
    }
  }

  useEffect(() => {
    fetchOrderList(1, true)
  }, [activeTab, userInfo?.id])

  useEffect(() => {
    setFilteredOrders(orderRecords)
  }, [orderRecords])

  const displayOrders = searchValue ? filteredOrders : orderRecords

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className='order-management-page'>
        {/* 页面标题 */}
        <View className='page-header'>
          <Text className='page-title'>订单管理</Text>
          <Text className='page-subtitle'>查看和管理您的所有订单</Text>
        </View>

        {/* 搜索栏 */}
        <View className='search-section'>
          <SearchBar
            value={searchValue}
            placeholder='搜索订单名称或订单号'
            onSearch={handleSearch}
            onChange={handleSearch}
            clearable
          />
        </View>

        {/* 订单分类标签 */}
        <View className='tabs-section'>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            type='smile'
          >
            <TabPane title='全部订单' value='all' />
            <TabPane title='课程订单' value='course' />
          </Tabs>
        </View>

        {/* 订单列表 */}
        <View className='orders-section'>
          {loading && pageNum === 1 ? (
            <View className='loading-container'>
              <Loading type='spinner' />
              <Text>加载中...</Text>
            </View>
          ) : displayOrders.length > 0 ? (
            <>
              <CellGroup>
                {displayOrders.map((order) => (
                  <Cell
                    key={`${order.id}-${order.orderNo}`}
                    className='order-cell'
                    onClick={() => handleOrderClick(order)}
                  >
                    <View className='order-content'>
                      <View className='order-header'>
                        <Text className='order-name'>{order.orderName}</Text>
                        <Tag
                          color={getStatusColor(order.paymentStatus)}
                          className='status-tag'
                        >
                          {getStatusText(order.paymentStatus)}
                        </Tag>
                      </View>
                      
                      <View className='order-info'>
                        <Text className='order-no'>订单号：{order.orderNo}</Text>
                        <Text className='order-type'>
                          类型：{getBusinessTypeText(order.businessType)}
                        </Text>
                      </View>
                      
                      <View className='order-footer'>
                        <Text className='order-time'>
                          创建时间：{formatDate(order.createTime)}
                        </Text>
                        {order.paymentTime && (
                          <Text className='payment-time'>
                            支付时间：{formatDate(order.paymentTime)}
                          </Text>
                        )}
                      </View>
                      
                      {order.amount && (
                        <View className='order-amount'>
                          <Text className='amount-text'>¥{order.amount}</Text>
                        </View>
                      )}
                    </View>
                    
                    <ArrowRight className='arrow-icon' />
                  </Cell>
                ))}
              </CellGroup>
              
              {/* 加载更多 */}
              {hasMore && (
                <View className='load-more-section'>
                  <Button
                    type='default'
                    size='small'
                    loading={loading}
                    onClick={handleLoadMore}
                  >
                    {loading ? '加载中...' : '加载更多'}
                  </Button>
                </View>
              )}
              
              {!hasMore && displayOrders.length > 0 && (
                <View className='no-more-tip'>
                  <Text>已显示全部订单</Text>
                </View>
              )}
            </>
          ) : (
            <View className='empty-container'>
              {searchValue ? (
                <Empty
                  image='search'
                  description='未找到相关订单'
                >
                  <Button
                    type='primary'
                    size='small'
                    onClick={() => {
                      setSearchValue('')
                      handleSearch('')
                    }}
                  >
                    清除搜索
                  </Button>
                </Empty>
              ) : (
                <EmptyPlaceholder type='order' />
              )}
            </View>
          )}
        </View>
      </View>
    </ConfigProvider>
  )
}

export default OrderManagementPage