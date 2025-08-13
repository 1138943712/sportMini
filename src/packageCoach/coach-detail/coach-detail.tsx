import Taro from '@tarojs/taro'
import { View, Text, ScrollView, Image } from '@tarojs/components'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { useAppStore } from '@/store/app'
import { 
  Cell, 
  CellGroup, 
  Button, 
  Tabs, 
  TabPane,
  Tag,
  Rate,
  Avatar,
  Loading,
  Divider
} from '@nutui/nutui-react-taro'
import { 
  Clock, 
  Star, 
  User,
  Phone,
  Location,
  Heart,
  Message,
  Share,
  ArrowLeft
} from '@nutui/icons-react-taro'
import EmptyPlaceholder from '@/components/EmptyPlaceholder'
import './coach-detail.scss'

// 教练信息接口
interface CoachInfo {
  id: string
  name: string
  avatar: string
  photos: string[]
  rating: number
  totalReviews: number
  experience: number // 教龄
  phone: string
  location: string
  introduction: string
  teachingPhilosophy: string
  specialties: string[]
  projects: CoachProject[]
  reviews: CoachReview[]
  certificates: string[]
  achievements: string[]
}

// 教练项目接口
interface CoachProject {
  id: string
  name: string
  description: string
  price: number
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  schedule: string[]
}

// 教练评价接口
interface CoachReview {
  id: string
  studentName: string
  studentAvatar: string
  rating: number
  content: string
  date: string
  project: string
  images?: string[]
}

const CoachDetail = () => {
  const { endpoint } = useAppStore()
  const [activeTab, setActiveTab] = useState('info')
  const [loading, setLoading] = useState(false)
  const [coachInfo, setCoachInfo] = useState<CoachInfo | null>(null)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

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
      title: '教练详情'
    })

    // 初始化数据
    loadCoachData()
  }, [endpoint])

  // 加载教练数据
  const loadCoachData = useCallback(async () => {
    setLoading(true)
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockCoachData: CoachInfo = {
        id: '1',
        name: '张教练',
        avatar: 'https://via.placeholder.com/120x120/667eea/ffffff?text=张',
        photos: [
          'https://via.placeholder.com/400x300/667eea/ffffff?text=训练1',
          'https://via.placeholder.com/400x300/764ba2/ffffff?text=训练2',
          'https://via.placeholder.com/400x300/f093fb/ffffff?text=训练3',
          'https://via.placeholder.com/400x300/f5576c/ffffff?text=训练4'
        ],
        rating: 4.8,
        totalReviews: 156,
        experience: 8,
        phone: '138****8888',
        location: '北京市朝阳区篮球馆',
        introduction: '张教练拥有8年专业篮球教学经验，曾效力于CBA职业联赛，获得多项个人荣誉。专注于青少年篮球培训，培养出多名优秀学员。擅长因材施教，注重基本功训练，深受学员和家长喜爱。',
        teachingPhilosophy: '以学员为中心，因材施教，注重基本功训练，培养学员的篮球兴趣和竞技精神。通过科学的教学方法，让每个学员都能在快乐中提升球技。',
        specialties: ['青少年篮球培训', '投篮技术', '运球技巧', '战术配合', '体能训练'],
        projects: [
          {
            id: '1',
            name: '篮球基础班',
            description: '适合零基础学员，从基本功开始训练',
            price: 200,
            duration: '90分钟',
            level: 'beginner',
            schedule: ['周一 19:00-20:30', '周三 19:00-20:30', '周六 14:00-15:30']
          },
          {
            id: '2',
            name: '篮球进阶班',
            description: '适合有一定基础的学员，提升技战术水平',
            price: 250,
            duration: '90分钟',
            level: 'intermediate',
            schedule: ['周二 19:00-20:30', '周四 19:00-20:30', '周日 14:00-15:30']
          },
          {
            id: '3',
            name: '篮球精英班',
            description: '适合高水平学员，专业竞技训练',
            price: 300,
            duration: '120分钟',
            level: 'advanced',
            schedule: ['周五 19:00-21:00', '周日 16:00-18:00']
          }
        ],
        reviews: [
          {
            id: '1',
            studentName: '李同学',
            studentAvatar: 'https://via.placeholder.com/40x40/667eea/ffffff?text=李',
            rating: 5,
            content: '张教练教学非常认真，技术讲解很详细，我的投篮命中率提升了很多！',
            date: '2024-01-15',
            project: '篮球基础班',
            images: ['https://via.placeholder.com/80x80/667eea/ffffff?text=图1']
          },
          {
            id: '2',
            studentName: '王同学',
            studentAvatar: 'https://via.placeholder.com/40x40/764ba2/ffffff?text=王',
            rating: 5,
            content: '教练很有耐心，会根据每个人的情况调整训练计划，推荐！',
            date: '2024-01-12',
            project: '篮球进阶班'
          },
          {
            id: '3',
            studentName: '赵同学',
            studentAvatar: 'https://via.placeholder.com/40x40/f093fb/ffffff?text=赵',
            rating: 4,
            content: '训练强度适中，技术提升明显，教练经验丰富。',
            date: '2024-01-10',
            project: '篮球精英班'
          }
        ],
        certificates: [
          '国家篮球教练员证书',
          '青少年篮球培训师证书',
          '运动康复师证书'
        ],
        achievements: [
          'CBA职业联赛球员',
          '全国青年篮球锦标赛冠军',
          '省级优秀教练员'
        ]
      }
      
      setCoachInfo(mockCoachData)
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

  // 返回上一页
  const goBack = useCallback(() => {
    Taro.navigateBack()
  }, [])

  // 拨打电话
  const callPhone = useCallback(() => {
    if (coachInfo?.phone) {
      Taro.showActionSheet({
        itemList: ['拨打电话', '复制号码'],
        success: (res) => {
          if (res.tapIndex === 0) {
            Taro.makePhoneCall({
              phoneNumber: coachInfo.phone.replace(/\*/g, '')
            })
          } else if (res.tapIndex === 1) {
            Taro.setClipboardData({
              data: coachInfo.phone,
              success: () => {
                Taro.showToast({
                  title: '号码已复制',
                  icon: 'success',
                  duration: 1500
                })
              }
            })
          }
        }
      })
    }
  }, [coachInfo?.phone])

  // 分享功能
  const onShare = useCallback(() => {
    Taro.showShareMenu({
      withShareTicket: true
    })
  }, [])

  // 预约课程
  const bookCourse = useCallback(() => {
    Taro.showToast({
      title: '预约功能开发中',
      icon: 'none',
      duration: 2000
    })
  }, [])

  // 查看大图
  const viewPhoto = useCallback((index: number) => {
    if (coachInfo?.photos) {
      Taro.previewImage({
        current: coachInfo.photos[index],
        urls: coachInfo.photos
      })
    }
  }, [coachInfo?.photos])

  // 获取等级标签
  const getLevelTag = useCallback((level: string) => {
    switch (level) {
      case 'beginner':
        return <Tag type="primary">初级</Tag>
      case 'intermediate':
        return <Tag type="warning">中级</Tag>
      case 'advanced':
        return <Tag type="danger">高级</Tag>
      default:
        return <Tag type="primary">初级</Tag>
    }
  }, [])

  // 格式化价格
  const formatPrice = useCallback((price: number) => {
    return `¥${price}/课时`
  }, [])

  // 格式化时间
  const formatTime = useCallback((timeStr: string) => {
    const date = new Date(timeStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) {
      return '今天'
    } else if (days === 1) {
      return '昨天'
    } else if (days < 7) {
      return `${days}天前`
    } else {
      return date.toLocaleDateString('zh-CN')
    }
  }, [])

  if (loading) {
    return (
      <View className='coach-detail-container'>
        <View className='loading-container'>
          <Loading type="circular" />
          <Text className='loading-text'>加载中...</Text>
        </View>
      </View>
    )
  }

  if (!coachInfo) {
    return (
      <View className='coach-detail-container'>
        <EmptyPlaceholder description="教练信息不存在" />
      </View>
    )
  }

  return (
    <View className='coach-detail-container'>
      {/* 头部导航 */}
      <View className='header-nav'>
        <View className='nav-back' onClick={goBack}>
          <ArrowLeft />
        </View>
        <View className='nav-actions'>
          <View className='action-btn' onClick={onShare}>
            <Share />
          </View>
        </View>
      </View>

      <ScrollView className='coach-scroll' scrollY>
        {/* 教练基本信息卡片 */}
        <View className='coach-card'>
          <View className='coach-header'>
            <View className='coach-avatar'>
              <Avatar src={coachInfo.avatar} size="large" />
            </View>
            <View className='coach-info'>
              <Text className='coach-name'>{coachInfo.name}</Text>
              <View className='coach-rating'>
                <Rate value={coachInfo.rating} readOnly />
                <Text className='rating-text'>{coachInfo.rating}</Text>
                <Text className='review-count'>({coachInfo.totalReviews}条评价)</Text>
              </View>
              <View className='coach-tags'>
                <Tag type="primary">{coachInfo.experience}年教龄</Tag>
                <Tag type="success">专业认证</Tag>
              </View>
            </View>
          </View>
          
          <View className='coach-contact'>
            <View className='contact-item' onClick={callPhone}>
              <Phone />
              <Text className='contact-text'>{coachInfo.phone}</Text>
            </View>
            <View className='contact-item'>
              <Location />
              <Text className='contact-text'>{coachInfo.location}</Text>
            </View>
          </View>
        </View>

        {/* 教练照片 */}
        <View className='photo-section'>
          <View className='section-title'>
            <Text className='title-text'>训练照片</Text>
          </View>
          <ScrollView className='photo-scroll' scrollX>
            <View className='photo-list'>
              {coachInfo.photos.map((photo, index) => (
                <View 
                  key={index} 
                  className='photo-item'
                  onClick={() => viewPhoto(index)}
                >
                  <Image src={photo} className='photo-image' mode='aspectFill' />
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 标签页内容 */}
        <View className='content-section'>
          <Tabs value={activeTab} onChange={(value) => setActiveTab(value as string)}>
            <TabPane title="基本信息" value="info">
              <View className='info-content'>
                {/* 简介 */}
                <View className='info-item'>
                  <View className='info-title'>
                    <User />
                    <Text className='title-text'>教练简介</Text>
                  </View>
                  <Text className='info-text'>{coachInfo.introduction}</Text>
                </View>

                {/* 教学理念 */}
                <View className='info-item'>
                  <View className='info-title'>
                    <Heart />
                    <Text className='title-text'>教学理念</Text>
                  </View>
                  <Text className='info-text'>{coachInfo.teachingPhilosophy}</Text>
                </View>

                {/* 专长领域 */}
                <View className='info-item'>
                  <View className='info-title'>
                    <Star />
                    <Text className='title-text'>专长领域</Text>
                  </View>
                  <View className='specialties-list'>
                    {coachInfo.specialties.map((specialty, index) => (
                      <Tag key={index} type="primary" style={{ margin: '0 8rpx 8rpx 0' }}>
                        {specialty}
                      </Tag>
                    ))}
                  </View>
                </View>

                {/* 证书成就 */}
                <View className='info-item'>
                  <View className='info-title'>
                    <Star />
                    <Text className='title-text'>证书成就</Text>
                  </View>
                  <View className='achievements-list'>
                    {coachInfo.certificates.map((cert, index) => (
                      <View key={index} className='achievement-item'>
                        <Text className='achievement-text'>• {cert}</Text>
                      </View>
                    ))}
                    {coachInfo.achievements.map((achievement, index) => (
                      <View key={index} className='achievement-item'>
                        <Text className='achievement-text'>• {achievement}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </TabPane>

            <TabPane title="训练项目" value="projects">
              <View className='projects-content'>
                {coachInfo.projects.map(project => (
                  <View key={project.id} className='project-item'>
                    <View className='project-header'>
                      <View className='project-info'>
                        <Text className='project-name'>{project.name}</Text>
                        <Text className='project-description'>{project.description}</Text>
                      </View>
                      <View className='project-price'>
                        <Text className='price-text'>{formatPrice(project.price)}</Text>
                        {getLevelTag(project.level)}
                      </View>
                    </View>
                    
                    <View className='project-details'>
                      <View className='detail-item'>
                        <Clock />
                        <Text className='detail-text'>{project.duration}</Text>
                      </View>
                    </View>
                    
                    <View className='project-schedule'>
                      <Text className='schedule-title'>上课时间：</Text>
                      {project.schedule.map((time, index) => (
                        <Text key={index} className='schedule-time'>{time}</Text>
                      ))}
                    </View>
                    
                    <Button 
                      type="primary" 
                      size="small" 
                      onClick={bookCourse}
                      style={endpoint ? { backgroundColor: endpoint.color } : {}}
                    >
                      立即预约
                    </Button>
                  </View>
                ))}
              </View>
            </TabPane>

            <TabPane title="学员评价" value="reviews">
              <View className='reviews-content'>
                {coachInfo.reviews.map(review => (
                  <View key={review.id} className='review-item'>
                    <View className='review-header'>
                      <View className='reviewer-info'>
                        <Avatar src={review.studentAvatar} size="small" />
                        <View className='reviewer-details'>
                          <Text className='reviewer-name'>{review.studentName}</Text>
                          <Text className='review-project'>{review.project}</Text>
                        </View>
                      </View>
                      <View className='review-rating'>
                        <Rate value={review.rating} readOnly />
                        <Text className='review-date'>{formatTime(review.date)}</Text>
                      </View>
                    </View>
                    
                    <Text className='review-content'>{review.content}</Text>
                    
                    {review.images && review.images.length > 0 && (
                      <View className='review-images'>
                        {review.images.map((image, index) => (
                          <Image 
                            key={index} 
                            src={image} 
                            className='review-image' 
                            mode='aspectFill'
                          />
                        ))}
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </TabPane>
          </Tabs>
        </View>
      </ScrollView>

      {/* 底部操作栏 */}
      <View className='bottom-actions'>
        <View className='action-left'>
          <View className='action-btn' onClick={callPhone}>
            <Phone />
            <Text className='btn-text'>电话咨询</Text>
          </View>
          <View className='action-btn'>
            <Message />
            <Text className='btn-text'>在线咨询</Text>
          </View>
        </View>
        <Button 
          type="primary" 
          size="large" 
          onClick={bookCourse}
          style={endpoint ? { backgroundColor: endpoint.color } : {}}
        >
          立即预约
        </Button>
      </View>
    </View>
  )
}

export default CoachDetail