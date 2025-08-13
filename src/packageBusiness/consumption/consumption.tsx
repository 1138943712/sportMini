import Taro from '@tarojs/taro'
import { View, Text, ScrollView } from '@tarojs/components'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { useAppStore } from '@/store/app'
import { 
  Cell, 
  CellGroup, 
  Button, 
  Tabs, 
  TabPane,
  Tag,
  Divider,
  DatePicker,
  Popup,
  Radio,
  RadioGroup,
  Loading
} from '@nutui/nutui-react-taro'
import { 
  Clock, 
  Filter, 
  Wallet,
  User,
  Star,
  Home,
  UserAdd,
  Share
} from '@nutui/icons-react-taro'
import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import './consumption.scss'

// 消费类型枚举
enum ConsumptionType {
  BASKETBALL = 'basketball',      // 篮球预约
  MEMBERSHIP = 'membership',      // 会员卡充值
  COURSE = 'course',              // 课程预约
  EQUIPMENT = 'equipment',        // 器材租赁
  ACTIVITY = 'activity',          // 活动报名
  OTHER = 'other'                 // 其他消费
}

// 支付方式枚举
enum PaymentMethod {
  BALANCE = 'balance',            // 余额支付
  WECHAT = 'wechat',              // 微信支付
  ALIPAY = 'alipay',              // 支付宝支付
  CARD = 'card'                   // 银行卡支付
}

// 消费记录接口
interface ConsumptionRecord {
  id: string
  type: ConsumptionType
  title: string
  amount: number
  paymentMethod: PaymentMethod
  consumeTime: string
  status: 'success' | 'pending' | 'failed'
  description?: string
  orderNo: string
}

const Consumption = () => {
  const { endpoint } = useAppStore()
  const [activeTab, setActiveTab] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterData, setFilterData] = useState({
    type: 'all',
    paymentMethod: 'all',
    dateRange: '',
    minAmount: '',
    maxAmount: ''
  })

  // 模拟消费记录数据
  const [consumptionRecords, setConsumptionRecords] = useState<ConsumptionRecord[]>([])

  useEffect(() => {
    // 设置导航栏颜色和标题
    if (endpoint) {
      Taro.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: endpoint.color,
        animation: {
          duration: 300,
          timingFunc: 'easeInOut',
        },
      })
    }
    
    // 设置页面标题
    Taro.setNavigationBarTitle({
      title: '消费记录'
    })

    // 初始化数据
    loadInitialData()
  }, [endpoint])

  // 初始化数据加载
  const loadInitialData = useCallback(async () => {
    setLoading(true)
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockData: ConsumptionRecord[] = [
        {
          id: '1',
          type: ConsumptionType.BASKETBALL,
          title: '篮球场地预约',
          amount: 80,
          paymentMethod: PaymentMethod.WECHAT,
          consumeTime: '2024-01-15 14:30:00',
          status: 'success',
          description: '室内篮球场 2小时',
          orderNo: 'BB202401150001'
        },
        {
          id: '2',
          type: ConsumptionType.MEMBERSHIP,
          title: '会员卡充值',
          amount: 500,
          paymentMethod: PaymentMethod.ALIPAY,
          consumeTime: '2024-01-14 10:15:00',
          status: 'success',
          description: '充值500元，赠送50元',
          orderNo: 'MC202401140001'
        },
        {
          id: '3',
          type: ConsumptionType.COURSE,
          title: '私教课程预约',
          amount: 200,
          paymentMethod: PaymentMethod.BALANCE,
          consumeTime: '2024-01-13 16:00:00',
          status: 'success',
          description: '篮球私教课 1小时',
          orderNo: 'CC202401130001'
        },
        {
          id: '4',
          type: ConsumptionType.EQUIPMENT,
          title: '篮球租赁',
          amount: 20,
          paymentMethod: PaymentMethod.WECHAT,
          consumeTime: '2024-01-12 19:30:00',
          status: 'success',
          description: '标准篮球 2小时',
          orderNo: 'EQ202401120001'
        },
        {
          id: '5',
          type: ConsumptionType.ACTIVITY,
          title: '篮球比赛报名',
          amount: 150,
          paymentMethod: PaymentMethod.ALIPAY,
          consumeTime: '2024-01-11 09:45:00',
          status: 'success',
          description: '周末篮球联赛报名费',
          orderNo: 'AC202401110001'
        }
      ]
      
      setConsumptionRecords(mockData)
    } catch (error) {
      Taro.showToast({
        title: '加载失败',
        icon: 'error',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }, [])

  // 下拉刷新
  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    try {
      await loadInitialData()
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500
      })
    } catch (error) {
      Taro.showToast({
        title: '刷新失败',
        icon: 'error',
        duration: 2000
      })
    } finally {
      setRefreshing(false)
    }
  }, [loadInitialData])

  // 上拉加载更多
  const onLoadMore = useCallback(async () => {
    if (!hasMore || loading) return
    
    setLoading(true)
    try {
      // 模拟加载更多数据
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const newData: ConsumptionRecord[] = Array.from({ length: 5 }, (_, index) => ({
        id: `${consumptionRecords.length + index + 1}`,
        type: [ConsumptionType.BASKETBALL, ConsumptionType.MEMBERSHIP, ConsumptionType.COURSE][Math.floor(Math.random() * 3)],
        title: `消费记录 ${consumptionRecords.length + index + 1}`,
        amount: Math.floor(Math.random() * 500) + 50,
        paymentMethod: [PaymentMethod.WECHAT, PaymentMethod.ALIPAY, PaymentMethod.BALANCE][Math.floor(Math.random() * 3)],
        consumeTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').substring(0, 19),
        status: 'success',
        description: '模拟消费记录',
        orderNo: `ORDER${Date.now()}${index}`
      }))
      
      setConsumptionRecords(prev => [...prev, ...newData])
      setCurrentPage(prev => prev + 1)
      
      // 模拟没有更多数据
      if (currentPage >= 3) {
        setHasMore(false)
      }
    } catch (error) {
      Taro.showToast({
        title: '加载失败',
        icon: 'error',
        duration: 2000
      })
    } finally {
      setLoading(false)
    }
  }, [consumptionRecords.length, hasMore, loading, currentPage])

  // 获取消费类型图标
  const getTypeIcon = useCallback((type: ConsumptionType) => {
    switch (type) {
      case ConsumptionType.BASKETBALL:
        return <Home />
      case ConsumptionType.MEMBERSHIP:
        return <User />
      case ConsumptionType.COURSE:
        return <Star />
      case ConsumptionType.EQUIPMENT:
        return <Home />
      case ConsumptionType.ACTIVITY:
        return <User />
      default:
        return <UserAdd />
    }
  }, [])

  // 获取消费类型名称
  const getTypeName = useCallback((type: ConsumptionType) => {
    switch (type) {
      case ConsumptionType.BASKETBALL:
        return '篮球预约'
      case ConsumptionType.MEMBERSHIP:
        return '会员充值'
      case ConsumptionType.COURSE:
        return '课程预约'
      case ConsumptionType.EQUIPMENT:
        return '器材租赁'
      case ConsumptionType.ACTIVITY:
        return '活动报名'
      default:
        return '其他消费'
    }
  }, [])

  // 获取支付方式图标
  const getPaymentIcon = useCallback((method: PaymentMethod) => {
    switch (method) {
      case PaymentMethod.BALANCE:
        return <Wallet />
      case PaymentMethod.WECHAT:
        return <User />
      case PaymentMethod.ALIPAY:
        return <User />
      default:
        return <Wallet />
    }
  }, [])

  // 获取支付方式名称
  const getPaymentName = useCallback((method: PaymentMethod) => {
    switch (method) {
      case PaymentMethod.BALANCE:
        return '余额支付'
      case PaymentMethod.WECHAT:
        return '微信支付'
      case PaymentMethod.ALIPAY:
        return '支付宝支付'
      case PaymentMethod.CARD:
        return '银行卡支付'
      default:
        return '其他支付'
    }
  }, [])

  // 获取状态标签
  const getStatusTag = useCallback((status: string) => {
    switch (status) {
      case 'success':
        return <Tag type="success">成功</Tag>
      case 'pending':
        return <Tag type="warning">处理中</Tag>
      case 'failed':
        return <Tag type="danger">失败</Tag>
      default:
        return <Tag type="primary">未知</Tag>
    }
  }, [])

  // 格式化金额
  const formatAmount = useCallback((amount: number) => {
    return `¥${amount.toFixed(2)}`
  }, [])

  // 格式化时间
  const formatTime = useCallback((timeStr: string) => {
    const date = new Date(timeStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) {
      return '今天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    } else if (days === 1) {
      return '昨天 ' + date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    } else if (days < 7) {
      return `${days}天前`
    } else {
      return date.toLocaleDateString('zh-CN')
    }
  }, [])

  // 过滤记录 - 使用useMemo优化性能
  const filteredRecords = useMemo(() => {
    let filtered = consumptionRecords

    if (filterData.type !== 'all') {
      filtered = filtered.filter(record => record.type === filterData.type)
    }

    if (filterData.paymentMethod !== 'all') {
      filtered = filtered.filter(record => record.paymentMethod === filterData.paymentMethod)
    }

    if (filterData.minAmount) {
      filtered = filtered.filter(record => record.amount >= parseFloat(filterData.minAmount))
    }

    if (filterData.maxAmount) {
      filtered = filtered.filter(record => record.amount <= parseFloat(filterData.maxAmount))
    }

    return filtered
  }, [consumptionRecords, filterData])

  // 获取统计数据 - 使用useMemo优化性能
  const statistics = useMemo(() => {
    const records = filteredRecords
    const totalAmount = records.reduce((sum, record) => sum + record.amount, 0)
    const successCount = records.filter(record => record.status === 'success').length
    
    return {
      totalAmount,
      totalCount: records.length,
      successCount
    }
  }, [filteredRecords])

  // 重置筛选
  const resetFilter = useCallback(() => {
    setFilterData({
      type: 'all',
      paymentMethod: 'all',
      dateRange: '',
      minAmount: '',
      maxAmount: ''
    })
    setShowFilter(false)
  }, [])

  // 应用筛选
  const applyFilter = useCallback(() => {
    setShowFilter(false)
    Taro.showToast({
      title: '筛选已应用',
      icon: 'success',
      duration: 1500
    })
  }, [])

  // 分享功能
  const onShare = useCallback(() => {
    Taro.showShareMenu({
      withShareTicket: true
    })
  }, [])

  // 导出功能
  const onExport = useCallback(() => {
    Taro.showActionSheet({
      itemList: ['导出为Excel', '导出为PDF', '复制到剪贴板'],
      success: (res) => {
        Taro.showToast({
          title: '导出功能开发中',
          icon: 'none',
          duration: 2000
        })
      }
    })
  }, [])

  // 点击记录项
  const onRecordClick = useCallback((record: ConsumptionRecord) => {
    Taro.showActionSheet({
      itemList: ['查看详情', '复制订单号', '联系客服'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            Taro.showToast({
              title: '详情功能开发中',
              icon: 'none',
              duration: 1500
            })
            break
          case 1:
            Taro.setClipboardData({
              data: record.orderNo,
              success: () => {
                Taro.showToast({
                  title: '订单号已复制',
                  icon: 'success',
                  duration: 1500
                })
              }
            })
            break
          case 2:
            Taro.showToast({
              title: '客服功能开发中',
              icon: 'none',
              duration: 1500
            })
            break
        }
      }
    })
  }, [])

  // 渲染记录项
  const renderRecordItem = useCallback((record: ConsumptionRecord) => (
    <View key={record.id} className='record-item' onClick={() => onRecordClick(record)}>
      <View className='record-header'>
        <View className='record-type'>
          <View className='type-icon' style={{ color: endpoint?.color }}>
            {getTypeIcon(record.type)}
          </View>
          <View className='type-info'>
            <Text className='type-name'>{getTypeName(record.type)}</Text>
            <Text className='record-title'>{record.title}</Text>
          </View>
        </View>
        <View className='record-amount'>
          <Text className='amount-text'>{formatAmount(record.amount)}</Text>
          {getStatusTag(record.status)}
        </View>
      </View>
      
      <View className='record-details'>
        <View className='detail-item'>
          <Clock />
          <Text className='detail-text'>{formatTime(record.consumeTime)}</Text>
        </View>
        <View className='detail-item'>
          {getPaymentIcon(record.paymentMethod)}
          <Text className='detail-text'>{getPaymentName(record.paymentMethod)}</Text>
        </View>
      </View>
      
      {record.description && (
        <View className='record-description'>
          <Text className='description-text'>{record.description}</Text>
        </View>
      )}
      
      <View className='record-footer'>
        <Text className='order-no'>订单号：{record.orderNo}</Text>
      </View>
    </View>
  ), [endpoint?.color, getTypeIcon, getTypeName, getStatusTag, formatAmount, formatTime, getPaymentIcon, getPaymentName, onRecordClick])

  return (
    <View className='consumption-container'>
      {/* 头部统计 */}
      <View className='consumption-header'>
        <View className='header-content'>
          <Text className='title'>消费记录</Text>
          <View className='header-actions'>
            <View className='action-btn' onClick={onShare}>
              <Share />
            </View>
            <View className='action-btn' onClick={onExport}>
              <User />
            </View>
            <View className='filter-btn' onClick={() => setShowFilter(true)}>
              <Filter />
              <Text>筛选</Text>
            </View>
          </View>
        </View>
        
        <View className='statistics'>
          <View className='stat-item'>
            <Text className='stat-label'>总消费</Text>
            <Text className='stat-value'>{formatAmount(statistics.totalAmount)}</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-label'>总笔数</Text>
            <Text className='stat-value'>{statistics.totalCount}</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-label'>成功</Text>
            <Text className='stat-value'>{statistics.successCount}</Text>
          </View>
        </View>
      </View>

      {/* 标签页 */}
      <View className='consumption-content'>
        <Tabs value={activeTab} onChange={(value) => setActiveTab(value as string)}>
          <TabPane title="全部" value="all">
            <ScrollView 
              className='records-scroll'
              scrollY
              refresherEnabled
              refresherTriggered={refreshing}
              onRefresherRefresh={onRefresh}
              onScrollToLower={onLoadMore}
              lowerThreshold={100}
            >
              <View className='records-list'>
                {loading && consumptionRecords.length === 0 ? (
                  <View className='loading-container'>
                    <Loading type="circular" />
                    <Text className='loading-text'>加载中...</Text>
                  </View>
                ) : filteredRecords.length > 0 ? (
                  <>
                    {filteredRecords.map(renderRecordItem)}
                    {loading && (
                      <View className='loading-more'>
                        <Loading type="circular" />
                        <Text className='loading-text'>加载更多...</Text>
                      </View>
                    )}
                    {!hasMore && filteredRecords.length > 0 && (
                      <View className='no-more'>
                        <Text className='no-more-text'>没有更多数据了</Text>
                      </View>
                    )}
                  </>
                ) : (
                  <EmptyPlaceholder description="暂无消费记录" />
                )}
              </View>
            </ScrollView>
          </TabPane>
          
          <TabPane title="篮球预约" value="basketball">
            <ScrollView 
              className='records-scroll'
              scrollY
              refresherEnabled
              refresherTriggered={refreshing}
              onRefresherRefresh={onRefresh}
            >
              <View className='records-list'>
                {filteredRecords.filter(record => record.type === ConsumptionType.BASKETBALL).map(renderRecordItem)}
              </View>
            </ScrollView>
          </TabPane>
          
          <TabPane title="会员充值" value="membership">
            <ScrollView 
              className='records-scroll'
              scrollY
              refresherEnabled
              refresherTriggered={refreshing}
              onRefresherRefresh={onRefresh}
            >
              <View className='records-list'>
                {filteredRecords.filter(record => record.type === ConsumptionType.MEMBERSHIP).map(renderRecordItem)}
              </View>
            </ScrollView>
          </TabPane>
        </Tabs>
      </View>

      {/* 筛选弹窗 */}
      <Popup 
        visible={showFilter} 
        position="bottom" 
        onClose={() => setShowFilter(false)}
        style={{ height: '60%' }}
      >
        <View className='filter-popup'>
          <View className='filter-header'>
            <Text className='filter-title'>筛选条件</Text>
            <Text className='reset-btn' onClick={resetFilter}>重置</Text>
          </View>
          
          <View className='filter-content'>
            <CellGroup>
              <Cell title="消费类型">
                <RadioGroup value={filterData.type} onChange={(value) => setFilterData(prev => ({ ...prev, type: value as string }))}>
                  <Radio value="all">全部</Radio>
                  <Radio value={ConsumptionType.BASKETBALL}>篮球预约</Radio>
                  <Radio value={ConsumptionType.MEMBERSHIP}>会员充值</Radio>
                  <Radio value={ConsumptionType.COURSE}>课程预约</Radio>
                  <Radio value={ConsumptionType.EQUIPMENT}>器材租赁</Radio>
                  <Radio value={ConsumptionType.ACTIVITY}>活动报名</Radio>
                </RadioGroup>
              </Cell>
              
              <Cell title="支付方式">
                <RadioGroup value={filterData.paymentMethod} onChange={(value) => setFilterData(prev => ({ ...prev, paymentMethod: value as string }))}>
                  <Radio value="all">全部</Radio>
                  <Radio value={PaymentMethod.BALANCE}>余额支付</Radio>
                  <Radio value={PaymentMethod.WECHAT}>微信支付</Radio>
                  <Radio value={PaymentMethod.ALIPAY}>支付宝支付</Radio>
                  <Radio value={PaymentMethod.CARD}>银行卡支付</Radio>
                </RadioGroup>
              </Cell>
            </CellGroup>
          </View>
          
          <View className='filter-actions'>
            <Button block type="primary" onClick={applyFilter} style={endpoint ? { backgroundColor: endpoint.color } : {}}>
              应用筛选
            </Button>
          </View>
        </View>
      </Popup>
    </View>
  )
}

export default Consumption