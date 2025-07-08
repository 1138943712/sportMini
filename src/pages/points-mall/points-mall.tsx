import React, { useState } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button } from '@nutui/nutui-react-taro'
import './points-mall.scss'

const mockUser = {
  points: 1250
}
const mockTabs = [
  '全部', '运动装备', '健康食品', '课程优惠', '场地优惠'
]
const mockHot = [
  {
    img: 'https://img1.jpg',
    name: '专业运动水杯',
    points: 800,
    exchanged: 48
  },
  {
    img: 'https://img2.jpg',
    name: '速干运动毛巾',
    points: 500,
    exchanged: 105
  }
]
const mockGifts = [
  {
    img: 'https://img3.jpg',
    name: '多功能运动背包',
    points: 1500,
    exchanged: 25
  },
  {
    img: '',
    name: '健身蛋白粉',
    points: 1200,
    exchanged: 31
  },
  {
    img: '',
    name: '课程9折优惠券',
    points: 1000,
    exchanged: 85
  },
  {
    img: '',
    name: '游泳馆单次券',
    points: 600,
    exchanged: 125
  }
]

const PointsMall: React.FC = () => {
  const [tab, setTab] = useState(0)
  return (
    <View className='points-mall'>
      {/* 我的积分卡片 */}
      <View className='pm-points-card'>
        <View className='pm-points-row'>
          <View>
            <Text className='pm-points-label'>我的积分</Text>
            <Text className='pm-points-value'>{mockUser.points.toLocaleString()}</Text>
          </View>
          <Button className='pm-detail-btn' size='small'>积分明细</Button>
        </View>
        <View className='pm-points-tip'>
          <Text>每消费1元可获得10积分，积分可兑换礼品或抵扣消费</Text>
        </View>
      </View>
      {/* 分类Tab */}
      <ScrollView scrollX className='pm-tabs-scroll'>
        <View className='pm-tabs'>
          {mockTabs.map((t, i) => (
            <View
              key={t}
              className={`pm-tab${tab === i ? ' active' : ''}`}
              onClick={() => setTab(i)}
            >{t}</View>
          ))}
        </View>
      </ScrollView>
      {/* 热门兑换 */}
      <View className='pm-section'>
        <View className='pm-section-title'>热门兑换</View>
        <View className='pm-gift-list hot'>
          {mockHot.map(item => (
            <View className='pm-gift-card' key={item.name}>
              <Image className='pm-gift-img' src={item.img} mode='aspectFill' />
              <View className='pm-gift-info'>
                <Text className='pm-gift-name'>{item.name}</Text>
                <View className='pm-gift-meta'>
                  <Text className='pm-gift-points'>🎁 {item.points} 积分</Text>
                  <Text className='pm-gift-count'>已兑{item.exchanged}件</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
      {/* 全部礼品 */}
      <View className='pm-section'>
        <View className='pm-section-title'>全部礼品</View>
        <View className='pm-gift-list'>
          {mockGifts.map(item => (
            <View className='pm-gift-card' key={item.name}>
              {item.img ? (
                <Image className='pm-gift-img' src={item.img} mode='aspectFill' />
              ) : (
                <View className='pm-gift-img pm-gift-img-placeholder'></View>
              )}
              <View className='pm-gift-info'>
                <Text className='pm-gift-name'>{item.name}</Text>
                <View className='pm-gift-meta'>
                  <Text className='pm-gift-points'>🎁 {item.points} 积分</Text>
                  <Text className='pm-gift-count'>已兑{item.exchanged}件</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}

export default PointsMall 