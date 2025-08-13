import React, { useState } from 'react'
import { View, Text, ScrollView } from '@tarojs/components'
import './points-detail.scss'

const mockSummary = {
  earned: 350,
  used: -500,
  current: 1250
}
const mockTabs = ['全部', '获得积分', '使用积分', '即将过期']
const mockList = [
  {
    icon: 'calendar',
    type: '场地预约',
    desc: '预约成功',
    value: 50,
    date: '10:30',
    color: '#3578fa',
    timeType: 'today'
  },
  {
    icon: 'gift',
    type: '积分兑换',
    desc: '场地优惠券',
    value: -500,
    date: '15:45',
    color: '#00c48f',
    timeType: 'yesterday'
  },
  {
    icon: 'book',
    type: '课程报名',
    desc: '游泳课程',
    value: 100,
    date: '09:20',
    color: '#6c63ff',
    timeType: 'yesterday'
  },
  {
    icon: 'megaphone',
    type: '活动参与',
    desc: '游泳比赛',
    value: 200,
    date: '2024-03-10',
    color: '#ffb800',
    timeType: 'earlier'
  },
  {
    icon: 'star',
    type: '评价奖励',
    desc: '课程评价',
    value: 50,
    date: '2024-03-08',
    color: '#ffb800',
    timeType: 'earlier'
  }
]

const timeMap = {
  today: '今日',
  yesterday: '昨日',
  earlier: '更早'
}

const PointsDetail: React.FC = () => {
  const [tab, setTab] = useState(0)
  return (
    <View className='points-detail'>
      {/* 积分统计卡片 */}
      <View className='pd-summary-card'>
        <View className='pd-summary-row'>
          <View className='pd-summary-item'>
            <Text className='pd-summary-label'>本月获得</Text>
            <Text className='pd-summary-value plus'>+{mockSummary.earned}</Text>
          </View>
          <View className='pd-summary-item'>
            <Text className='pd-summary-label'>本月使用</Text>
            <Text className='pd-summary-value minus'>{mockSummary.used}</Text>
          </View>
          <View className='pd-summary-item'>
            <Text className='pd-summary-label'>当前积分</Text>
            <Text className='pd-summary-value current'>{mockSummary.current}</Text>
          </View>
        </View>
      </View>
      {/* 分类Tab */}
      <ScrollView scrollX className='pd-tabs-scroll'>
        <View className='pd-tabs'>
          {mockTabs.map((t, i) => (
            <View
              key={t}
              className={`pd-tab${tab === i ? ' active' : ''}`}
              onClick={() => setTab(i)}
            >{t}</View>
          ))}
        </View>
      </ScrollView>
      {/* 时间分组 */}
      <View className='pd-list-group'>
        {Object.keys(timeMap).map(timeType => (
          <View key={timeType}>
            <View className='pd-list-time'>{timeMap[timeType]}</View>
            {mockList.filter(item => item.timeType === timeType).map((item, idx) => (
              <View className='pd-list-item' key={item.type + idx}>
                <View className={`pd-list-icon ${item.icon}`} style={{ background: item.color }}></View>
                <View className='pd-list-info'>
                  <Text className='pd-list-type'>{item.type}</Text>
                  <Text className='pd-list-desc'>{item.desc}</Text>
                </View>
                <View className='pd-list-value'>
                  <Text className={item.value > 0 ? 'plus' : 'minus'}>{item.value > 0 ? '+' : ''}{item.value}</Text>
                  <Text className='pd-list-date'>{item.date}</Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </View>
      {/* 加载更多 */}
      <View className='pd-load-more'>加载更多</View>
    </View>
  )
}

export default PointsDetail 