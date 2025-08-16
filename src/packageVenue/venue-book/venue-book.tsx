import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, ScrollView } from '@tarojs/components'
import { Button, Tabs, TabPane, Divider, Loading, Card, Tag } from '@nutui/nutui-react-taro'
import { Location, Clock, User, Star } from '@nutui/icons-react-taro'
import { getVenueSchedule, addVenueBooking } from '@/api/venue'
import { useTokenValidation } from '@/utils/useTokenCheck'
import useUserStore from '@/store/user'
import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import './venue-book.scss'
import { PayType } from '@/enums/common.enum'


// 最大可选择的时间段数量
const MAX_SELECTED_SLOTS = 1; // 目前限制为1个，后续可调整为2个

// 生成未来7天的日期
function getNext7Days(): { label: string; date: string; fullDate: string }[] {
  const days = ['日', '一', '二', '三', '四', '五', '六']
  const res: { label: string; date: string; fullDate: string }[] = []
  const now = new Date()
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getTime() + i * 24 * 60 * 60 * 1000)
    res.push({
      label: i === 0 ? '今天' : `周${days[d.getDay()]}`,
      date: `${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`,
      fullDate: `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`
    })
  }
  return res
}

interface SelectedSlot {
  venueNumberId: number
  priceDate: string
  startTime: string
  endTime: string
  price: number
}

interface TimeSlot {
  time: string
  slots: {
    venueNumberId: number
    price: number
    isAvailable: boolean
    priceDate: string
    startTime: string
    endTime: string
  }[]
}

const VenueBook: React.FC = () => {
  // 检查token状态（不强制跳转）
  const isLoggedIn = useTokenValidation()
  const { userInfo, fetchUserInfo } = useUserStore()

  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedVenue, setSelectedVenue] = useState(0)
  const [venues, setVenues] = useState<Venue.ScheduleItem[]>([])
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([])
  const [selectedSlots, setSelectedSlots] = useState<SelectedSlot[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dateList] = useState<{ label: string; date: string }[]>(getNext7Days())
  const [venueId, setVenueId] = useState<number | undefined>()

  const days = getNext7Days()

  useEffect(() => {
    // 获取路由参数中的场馆id
    const instance = Taro.getCurrentInstance()
    const params = instance.router?.params
    if (params?.id) {
      setVenueId(Number(params.id))
    }
  }, [])

  useEffect(() => {
    if (venueId !== undefined) {
      fetchVenueSchedule()
    }
    // 获取用户信息
    if (isLoggedIn && !userInfo) {
      fetchUserInfo()
    }
  }, [venueId, isLoggedIn, userInfo])

  useEffect(() => {
    if (venues.length > 0) {
      generateTimeSlots()
    }
  }, [selectedDate, selectedVenue, venues])

  const fetchVenueSchedule = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await getVenueSchedule({
        id: venueId
      })
      if (response && response.length > 0) {
        // 如果有指定的场馆id，则过滤出对应的场馆
        if (venueId) {
          const filteredVenues = response.filter(venue => venue.id === venueId)
          if (filteredVenues.length > 0) {
            setVenues(filteredVenues)
          } else {
            setError('未找到指定场馆数据')
          }
        } else {
          setVenues(response)
        }
      } else {
        setError('暂无场地数据')
      }
    } catch (err) {
      console.error('获取场地排期失败:', err)
      setError('获取场地排期失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const generateTimeSlots = () => {
    if (!venues[selectedVenue] || !days[selectedDate]) return

    const currentVenue = venues[selectedVenue]
    const currentDate = days[selectedDate].fullDate
    const timeSlotMap = new Map<string, TimeSlot>()

    currentVenue.venueNumbers.forEach(venueNumber => {
      venueNumber.prices
        .filter(price => price.priceDate === currentDate)
        .forEach(price => {
          const timeKey = `${price.startTime}-${price.endTime}`
          if (!timeSlotMap.has(timeKey)) {
            timeSlotMap.set(timeKey, {
              time: timeKey,
              slots: []
            })
          }
          timeSlotMap.get(timeKey)!.slots.push({
            venueNumberId: venueNumber.id,
            price: price.price,
            isAvailable: price.isAvailable,
            priceDate: price.priceDate,
            startTime: price.startTime,
            endTime: price.endTime
          })
        })
    })

    const sortedTimeSlots = Array.from(timeSlotMap.values()).sort((a, b) => {
      return a.time.localeCompare(b.time)
    })

    setTimeSlots(sortedTimeSlots)
  }

  const handleSlotClick = (slot: TimeSlot['slots'][0]) => {
    if (!slot.isAvailable) return

    const slotKey = `${slot.venueNumberId}-${slot.priceDate}-${slot.startTime}-${slot.endTime}`
    const existingIndex = selectedSlots.findIndex(s =>
      `${s.venueNumberId}-${s.priceDate}-${s.startTime}-${s.endTime}` === slotKey
    )

    if (existingIndex > -1) {
      // 取消选择
      setSelectedSlots(selectedSlots.filter((_, index) => index !== existingIndex))
    } else {
      // 检查是否已达到最大选择数量
      if (selectedSlots.length >= MAX_SELECTED_SLOTS) {
        Taro.showToast({
          title: `最多只能选择${MAX_SELECTED_SLOTS}个时间段`,
          icon: 'none'
        })
        return
      }

      // 添加选择
      setSelectedSlots([...selectedSlots, {
        venueNumberId: slot.venueNumberId,
        priceDate: slot.priceDate,
        startTime: slot.startTime,
        endTime: slot.endTime,
        price: slot.price
      }])
    }
  }

  const isSlotSelected = (slot: TimeSlot['slots'][0]) => {
    return selectedSlots.some(s =>
      s.venueNumberId === slot.venueNumberId &&
      s.priceDate === slot.priceDate &&
      s.startTime === slot.startTime &&
      s.endTime === slot.endTime
    )
  }

  // 计算合计
  const total = selectedSlots.reduce((sum, slot) => sum + slot.price, 0)

  // 切换日期/场地类型时重置选择
  const handleDateChange = (idx: number) => {
    setSelectedDate(idx)
    setSelectedSlots([])
  }
  const handleVenueChange = (idx: number) => {
    setSelectedVenue(idx)
    setSelectedSlots([])
  }

  // 预订
  const handleBook = async () => {
    if (!isLoggedIn) {
      // 未登录时提示用户登录
      Taro.showModal({
        title: '提示',
        content: '预订场地需要先登录，是否前往登录？',
        success: (res) => {
          if (res.confirm) {
            Taro.navigateTo({
              url: '/packageUser/login/login'
            })
          }
        }
      })
      return
    }

    if (selectedSlots.length === 0) {
      Taro.showToast({ title: '请选择时间段', icon: 'none' })
      return
    }

    try {
      // 为每个选中的时段创建预订
      const bookingPromises = selectedSlots.map(slot => {
        const reservationData: Venue.Reservation = {
          reservationNumber: '', // 后端生成
          venueId: venues[selectedVenue].id,
          venueNumberId: slot.venueNumberId,
          reservationDate: slot.priceDate,
          startTime: slot.startTime,
          endTime: slot.endTime,
            userId: userInfo?.id || 0,
           contactName: userInfo?.realName || userInfo?.nickname || '',
           contactPhone: userInfo?.phone || '',
          reservationType: 1, // 1-个人预订
          price: slot.price,
          status: 0, // 0-待支付
          paymentType: PayType.WECHAT, // 默认微信支付



          remark: ''
        }
        return addVenueBooking(reservationData)
      })

      const results = await Promise.all(bookingPromises)
      console.log('预订成功', results);

      // 获取第一个预订的ID作为主订单ID
      const firstBookingId = results[0]?.data?.payOrderNo || results[0]?.payOrderNo

      Taro.showToast({ title: '预订成功', icon: 'success' })

      // 清空选择
      setSelectedSlots([])

      // 跳转到支付页面，使用实际的预订ID
      if (firstBookingId) {
        Taro.navigateTo({ url: `/packageBusiness/pay/pay?orderNo=${firstBookingId}&orderType=venue` })
      } else {
        console.error('未获取到预订ID')
        Taro.showToast({ title: '预订成功，但无法跳转到支付页面', icon: 'none' })
      }

    } catch (error) {
      console.error('预订失败:', error)
      Taro.showToast({ title: '预订失败，请重试', icon: 'none' })
    }
  }

  const getVenueNumberName = (venueNumberId: number) => {
    if (!venues[selectedVenue]) return ''
    const venueNumber = venues[selectedVenue].venueNumbers.find(vn => vn.id === venueNumberId)
    return venueNumber ? venueNumber.name : ''
  }

  if (loading) {
    return (
      <View className='venue-book'>
        <View className='loading-container'>
          <Loading type='spinner' />
          <Text className='loading-text'>加载中...</Text>
        </View>
      </View>
    )
  }

  if (error) {
    return (
      <View className='venue-book'>
        <EmptyPlaceholder description={error} />
        <Button type='primary' onClick={fetchVenueSchedule} className='retry-btn'>
          重试
        </Button>
      </View>
    )
  }

  if (venues.length === 0) {
    return (
      <View className='venue-book'>
        <EmptyPlaceholder description='暂无场地数据' />
      </View>
    )
  }

  return (
    <View className='venue-book'>
      {/* 顶部信息卡片 */}
      <View className='venue-info-card'>
        <View className='venue-info-header'>
          <View className='venue-title'>
            <Location size={20} color='#ff9900' />
            <Text className='venue-name'>{venues[selectedVenue]?.name || '场地预约'}</Text>
          </View>
          <Tag type='warning' size='small'>热门</Tag>
        </View>
        <View className='venue-info-content'>
          <View className='info-item'>
            <Clock size={16} color='#666' />
            <Text className='info-text'>营业时间：06:00-22:00</Text>
          </View>
          <View className='info-item'>
            <Clock size={16} color='#666' />
            <Text className='info-text'>提前1小时可预约</Text>
          </View>
        </View>
      </View>
      
      <View className='venue-book-notice'>
        <View className='notice-icon'>📋</View>
        <Text className='notice-text'>
          提交订单即代表认可并遵守 
          <Text className='venue-book-link' onClick={() => Taro.navigateTo({ url: '/packageOther/sports-rules/sports-rules' })}>
            《运动须知》
          </Text>
        </Text>
      </View>
      {/* 日期选择器 */}
      <View className='date-selector-section'>
        <View className='section-title'>
          <Clock size={18} color='#ff9900' />
          <Text className='title-text'>选择日期</Text>
        </View>
        <ScrollView scrollX className='venue-book-date-scroll'>
          <View className='venue-book-date-list'>
            {days.map((item, idx) => {
              const isToday = idx === 0
              const isSelected = selectedDate === idx
              return (
                <View
                  key={item.date}
                  className={`venue-book-date-item${isSelected ? ' active' : ''}${isToday ? ' today' : ''}`}
                  onClick={() => handleDateChange(idx)}
                >
                  <Text className='date-label'>{item.label}</Text>
                  <Text className='date-value'>{item.date}</Text>
                  {isToday && <View className='today-dot'></View>}
                </View>
              )
            })}
          </View>
        </ScrollView>
      </View>
      {/* 场地类型选择 */}
      {venues.length > 1 && (
        <View className='venue-type-section'>
          <View className='section-title'>
            <Star size={18} color='#ff9900' />
            <Text className='title-text'>场地类型</Text>
          </View>
          <View className='venue-book-tabs'>
            {venues.map((item, idx) => (
              <View
                key={item.id}
                className={`venue-book-tab${selectedVenue === idx ? ' active' : ''}`}
                onClick={() => handleVenueChange(idx)}
              >
                <Text className='tab-text'>{item.name}</Text>
                <Text className='tab-count'>{item.venueNumbers?.length || 0}个场地</Text>
              </View>
            ))}
          </View>
        </View>
      )}
      {/* 时间段选择 */}
      <View className='time-slots-section'>
        <View className='section-title'>
          <Clock size={18} color='#ff9900' />
          <Text className='title-text'>选择时间段</Text>
          <Text className='subtitle-text'>点击价格进行预约</Text>
        </View>
        
        <View className='venue-book-table-wrap'>
          {timeSlots.length === 0 ? (
            <EmptyPlaceholder description='当前日期暂无可预订时段' />
          ) : (
            <ScrollView scrollX className='venue-book-table-scroll'>
              <View className='venue-book-table'>
            <View className='venue-book-table-header'>
              <View className='venue-book-table-cell time-header'></View>
              {venues[selectedVenue]?.venueNumbers.map((venueNumber) => (
                <View key={venueNumber.id} className='venue-book-table-cell court-header'>
                  {venueNumber.name}
                </View>
              ))}
            </View>
            {timeSlots.map((timeSlot, timeIndex) => (
              <View key={timeIndex} className='venue-book-table-row'>
                <View className='venue-book-table-cell time-cell'>{timeSlot.time}</View>
                {venues[selectedVenue]?.venueNumbers.map((venueNumber) => {
                  const slot = timeSlot.slots.find(s => s.venueNumberId === venueNumber.id)
                  const isSelected = slot ? isSlotSelected(slot) : false
                  let cellClass = 'venue-book-table-cell'
                  if (!slot || !slot.isAvailable) cellClass += ' disabled'
                  else cellClass += ' available'
                  if (isSelected) cellClass += ' selected'

                  return (
                    <View
                      key={venueNumber.id}
                      className={cellClass}
                      onClick={() => slot && handleSlotClick(slot)}
                    >
                      {slot ? (slot.isAvailable ? slot.price.toFixed(2) : `${slot.price.toFixed(2)}`) : '-'}
                    </View>
                  )
                })}
              </View>
            ))}
              </View>
            </ScrollView>
          )}
      </View>
        {/* 图例说明 */}
        <View className='venue-book-legend'>
          <View className='legend-title'>图例说明：</View>
          <View className='legend-items'>
            <View className='legend-group'>
              <View className='legend-item selected'></View>
              <Text className='legend-text'>已选择</Text>
            </View>
            <View className='legend-group'>
              <View className='legend-item available'></View>
              <Text className='legend-text'>可预订</Text>
            </View>
            <View className='legend-group'>
              <View className='legend-item disabled'></View>
              <Text className='legend-text'>不可选</Text>
            </View>
          </View>
        </View>
      </View>
      {/* 底部预订栏 */}
      <View className='venue-book-footer'>
        <View className='venue-book-total'>
          <View className='total-header'>
            <User size={16} color='#666' />
            <Text className='selected-count'>已选 {selectedSlots.length} 个时段</Text>
          </View>
          <Text className='venue-book-total-amount'>￥{total.toFixed(2)}</Text>
          {selectedSlots.length > 0 && (
            <View className='selected-details'>
              {selectedSlots.map((slot, index) => (
                <View key={index} className='selected-item'>
                  <View className='item-icon'>🏓</View>
                  <Text className='item-text'>
                    {getVenueNumberName(slot.venueNumberId)} {slot.startTime}-{slot.endTime}
                  </Text>
                  <Text className='item-price'>￥{slot.price}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
        <Button 
          className={`venue-book-submit ${selectedSlots.length === 0 ? 'disabled' : ''}`}
          type='primary' 
          onClick={handleBook}
          disabled={selectedSlots.length === 0}
        >
          {selectedSlots.length === 0 ? '请选择时段' : '立即预订'}
        </Button>
      </View>
    </View>
  )
}

export default VenueBook
