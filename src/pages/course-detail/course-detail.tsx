import React, { useState } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Button } from '@nutui/nutui-react-taro'
import { Heart, HeartFill, ArrowLeft, User } from '@nutui/icons-react-taro'
import './course-detail.scss'

const mockCourse = {
  name: '高级瑜伽修炼课程',
  rating: 4.8,
  ratingCount: 125,
  duration: 90,
  enrolled: 36,
  price: 128,
  originalPrice: 168,
  isMember: true,
  isFavorite: false,
  coach: {
    name: '李教练',
    avatar: '',
    title: '瑜伽高级教练',
    exp: '5年教学经验',
    followed: false
  },
  schedule: [
    { day: '周一', time: '19:30' },
    { day: '周三', time: '19:30' },
    { day: '周五', time: '19:30' },
    { day: '周六', time: '10:30' }
  ],
  desc: '本课程适合有一定瑜伽基础的学员，将进一步提升平衡性、柔韧性和力量。课程内容包括高级体式练习、呼吸调节和冥想技巧，帮助学员达到身心平衡。',
  images: ['', '', '', ''],
  comments: [
    {
      user: '小王',
      avatar: '',
      content: '李教练很专业，课程安排合理，每次上完课都感觉特别舒服，推荐给有瑜伽基础的朋友！'
    }
  ]
}

const CourseDetail: React.FC = () => {
  const [favorite, setFavorite] = useState(mockCourse.isFavorite)
  const [followed, setFollowed] = useState(mockCourse.coach.followed)
  const [activeSchedule, setActiveSchedule] = useState(0)

  return (
    <View className='course-detail'>
      {/* 顶部卡片 */}
      <View className='cd-top-card'>
        <View className='cd-top-bar'>
          <View className='cd-fav-btn' onClick={() => setFavorite(f => !f)}>
            {favorite ? <HeartFill size={32} color='#ffb800' /> : <Heart size={32} />}
          </View>
        </View>
        <View className='cd-title'>{mockCourse.name}</View>
        <View className='cd-rating-row'>
          <Text className='cd-stars'>
            {'★'.repeat(Math.floor(mockCourse.rating))}
            {'☆'.repeat(5 - Math.floor(mockCourse.rating))}
          </Text>
          <Text className='cd-rating'>{mockCourse.rating.toFixed(1)}</Text>
          <Text className='cd-rating-count'>({mockCourse.ratingCount}人评价)</Text>
        </View>
        <View className='cd-meta-row'>
          <Text className='cd-meta'><User size={18} /> {mockCourse.duration}分钟/节</Text>
          <Text className='cd-meta'>已报名{mockCourse.enrolled}人</Text>
        </View>
      </View>

      {/* 课程费用卡片 */}
      <View className='cd-fee-card'>
        <View className='cd-fee-main'>
          <Text className='cd-fee-price'>￥{mockCourse.price}/节</Text>
          <Text className='cd-fee-original'>原价￥{mockCourse.originalPrice}</Text>
        </View>
        <Button className='cd-fee-btn' type='primary' size='small'>会员特惠</Button>
      </View>

      {/* 教练卡片 */}
      <View className='cd-coach-card'>
        <View className='cd-coach-avatar'>
          {mockCourse.coach.avatar ? (
            <Image src={mockCourse.coach.avatar} mode='aspectFill' />
          ) : (
            <User size={48} color='#ccc' />
          )}
        </View>
        <View className='cd-coach-info'>
          <Text className='cd-coach-name'>{mockCourse.coach.name}</Text>
          <Text className='cd-coach-title'>{mockCourse.coach.title} | {mockCourse.coach.exp}</Text>
        </View>
        <Button
          className='cd-coach-follow-btn'
          type={followed ? 'default' : 'primary'}
          size='small'
          onClick={() => setFollowed(f => !f)}
        >{followed ? '已关注' : '关注'}</Button>
      </View>

      {/* 课程安排 */}
      <View className='cd-section'>
        <View className='cd-section-title'>课程安排</View>
        <ScrollView scrollX className='cd-schedule-scroll'>
          <View className='cd-schedule-list'>
            {mockCourse.schedule.map((item, idx) => (
              <View
                key={item.day + item.time}
                className={`cd-schedule-item${activeSchedule === idx ? ' active' : ''}`}
                onClick={() => setActiveSchedule(idx)}
              >
                <Text className='cd-schedule-day'>{item.day}</Text>
                <Text className='cd-schedule-time'>{item.time}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* 课程详情 */}
      <View className='cd-section'>
        <View className='cd-section-title'>课程详情</View>
        <Text className='cd-desc'>{mockCourse.desc}</Text>
        <View className='cd-img-list'>
          {mockCourse.images.map((img, idx) => (
            <View className='cd-img-item' key={idx}></View>
          ))}
        </View>
      </View>

      {/* 用户评价 */}
      <View className='cd-section'>
        <View className='cd-section-title-row'>
          <View className='cd-section-title'>用户评价</View>
          <Text className='cd-section-more'>全部{mockCourse.ratingCount}条</Text>
        </View>
        <View className='cd-comment-card'>
          <View className='cd-comment-avatar'><User size={32} color='#ccc' /></View>
          <View className='cd-comment-info'>
            <Text className='cd-comment-user'>{mockCourse.comments[0].user}</Text>
            <Text className='cd-comment-content'>{mockCourse.comments[0].content}</Text>
          </View>
        </View>
      </View>

      {/* 底部预约按钮 */}
      <View className='cd-bottom-bar'>
        <Button className='cd-book-btn' type='primary' block>
          <User size={18} style={{ marginRight: 8 }} /> 立即预约
        </Button>
      </View>
    </View>
  )
}

export default CourseDetail 