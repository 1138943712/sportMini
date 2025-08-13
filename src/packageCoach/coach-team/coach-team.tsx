import React, { useState } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button } from '@nutui/nutui-react-taro'
import './coach-team.scss'

const coachTypes = [
  { label: '全部', value: 'all' },
  { label: '瑜伽', value: 'yoga' },
  { label: '力量训练', value: 'strength' },
  { label: '游泳', value: 'swim' },
  { label: '普拉提', value: 'pilates' },
]

const allCoaches = [
  {
    id: 1,
    name: '李教练',
    avatar: 'https://images.pexels.com/photos/2261482/pexels-photo-2261482.jpeg',
    type: '瑜伽',
    typeColor: '#6c63ff',
    isStar: true,
    starTag: '金牌教练',
    starTagColor: '#ffb800',
    rating: 4.8,
    ratingCount: 125,
    desc: '瑜伽高级教练 | 5年教学经验',
    intro: '瑜伽高级教练，5年教学经验',
    skills: ['瑜伽', '拉伸', '冥想'],
  },
  {
    id: 2,
    name: '张教练',
    avatar: 'https://images.pexels.com/photos/2261482/pexels-photo-2261482.jpeg',
    type: '力量训练',
    typeColor: '#3db36a',
    rating: 4.0,
    ratingCount: 80,
    desc: '专业健美运动员，7年教学经验',
    intro: '专业健美运动员，7年教学经验',
    skills: ['增肌', '减脂', '体能训练'],
  },
  {
    id: 3,
    name: '王教练',
    avatar: 'https://images.pexels.com/photos/2261482/pexels-photo-2261482.jpeg',
    type: '游泳',
    typeColor: '#1ec6e6',
    rating: 4.2,
    ratingCount: 60,
    desc: '前国家游泳队运动员，6年教学经验',
    intro: '前国家游泳队运动员，6年教学经验',
    skills: ['自由泳', '蛙泳', '儿童游泳'],
  },
  {
    id: 4,
    name: '陈教练',
    avatar: 'https://images.pexels.com/photos/2261482/pexels-photo-2261482.jpeg',
    type: '普拉提',
    typeColor: '#00bcd4',
    rating: 4.0,
    ratingCount: 45,
    desc: '资深普拉提教练，4年教学经验',
    intro: '资深普拉提教练，4年教学经验',
    skills: ['普拉提', '核心训练', '体态矫正'],
  },
]

const CoachTeam: React.FC = () => {
  const [activeType, setActiveType] = useState('all')

  const filteredCoaches = activeType === 'all'
    ? allCoaches
    : allCoaches.filter(c => c.type === coachTypes.find(t => t.value === activeType)?.label)

  const starCoach = allCoaches.find(c => c.isStar)

  return (
    <View className='coach-team'>
      {/* 顶部分类Tab */}
      <ScrollView scrollX className='coach-type-tabs'>
        <View className='coach-type-tab-list'>
          {coachTypes.map(item => (
            <View
              key={item.value}
              className={`coach-type-tab${activeType === item.value ? ' active' : ''}`}
              onClick={() => setActiveType(item.value)}
            >
              {item.label}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* 明星教练 */}
      {starCoach && (
        <View className='star-coach-section'>
          <Text className='section-title'>明星教练</Text>
          <View className='star-coach-card'>
            <Image className='star-coach-img' src={starCoach.avatar} mode='aspectFill' />
            <View className='star-coach-info'>
              <View className='star-coach-header'>
                <Text className='star-coach-name'>{starCoach.name}</Text>
                <Text className='star-coach-tag' style={{ background: starCoach.starTagColor }}>{starCoach.starTag}</Text>
              </View>
              <Text className='star-coach-desc'>{starCoach.desc}</Text>
              <View className='star-coach-rating'>
                <Text className='star-coach-stars'>
                  {'★'.repeat(Math.floor(starCoach.rating))}
                  {'☆'.repeat(5 - Math.floor(starCoach.rating))}
                </Text>
                <Text className='star-coach-score'>{starCoach.rating.toFixed(1)}</Text>
                <Text className='star-coach-count'>（{starCoach.ratingCount}条评价）</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* 全部教练 */}
      <View className='all-coach-section'>
        <Text className='section-title'>全部教练</Text>
        {filteredCoaches.map(coach => (
          <View className='coach-card' key={coach.id}>
            <Image className='coach-avatar' src={coach.avatar} mode='aspectFill' />
            <View className='coach-info'>
              <View className='coach-header'>
                <Text className='coach-name'>{coach.name}</Text>
                <Text className='coach-type' style={{ background: coach.typeColor }}>{coach.type}</Text>
                <Button className='coach-book-btn' type='default' size='small'>预约</Button>
              </View>
              <View className='coach-rating'>
                <Text className='coach-stars'>
                  {'★'.repeat(Math.floor(coach.rating))}
                  {'☆'.repeat(5 - Math.floor(coach.rating))}
                </Text>
                <Text className='coach-score'>{coach.rating.toFixed(1)}</Text>
              </View>
              <Text className='coach-intro'>{coach.intro}</Text>
              <View className='coach-skills'>
                {coach.skills.map(skill => (
                  <Text className='coach-skill' key={skill}>{skill}</Text>
                ))}
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default CoachTeam 