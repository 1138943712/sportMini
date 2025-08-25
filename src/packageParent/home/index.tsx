import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import { Tabs, TabPane, NoticeBar, Card, Button, Calendar, ConfigProvider, Tabbar, TabbarItem } from '@nutui/nutui-react-taro'
import { Home, Message, User, Calendar as CalendarIcon, Trophy, Notice, ArrowRight, BookOpen } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getAnnouncements } from '@/api/announcements'
import './index.scss'

interface Announcement {
  id: number
  title: string
  content: string
  createTime: string
  status: number
}

interface CourseEvent {
  id: number
  title: string
  date: string
  time: string
  type: string
  childName: string
}

interface TeachingDynamic {
  id: number
  title: string
  content: string
  createTime: string
  childName: string
  coachName: string
}

const ParentHomePage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#667eea'
  
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [courseEvents, setCourseEvents] = useState<CourseEvent[]>([])
  const [teachingDynamics, setTeachingDynamics] = useState<TeachingDynamic[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [activeTab, setActiveTab] = useState('home')

  // 获取场馆公告
  const fetchAnnouncements = async () => {
    try {
      const res = await getAnnouncements({
        pageNum: 1,
        pageSize: 5
      })
      if (res && res.records) {
        setAnnouncements(res.records)
      }
    } catch (error) {
      console.error('获取公告失败:', error)
    }
  }

  // 模拟获取子女课程日历数据
  const fetchCourseEvents = async () => {
    // 这里应该调用实际的API
    const mockEvents: CourseEvent[] = [
      {
        id: 1,
        title: '篮球训练课',
        date: '2024-01-15',
        time: '14:00-16:00',
        type: '训练课',
        childName: '小明'
      },
      {
        id: 2,
        title: '游泳基础课',
        date: '2024-01-16',
        time: '10:00-11:30',
        type: '基础课',
        childName: '小红'
      }
    ]
    setCourseEvents(mockEvents)
  }

  // 模拟获取教学动态数据
  const fetchTeachingDynamics = async () => {
    // 这里应该调用实际的API
    const mockDynamics: TeachingDynamic[] = [
      {
        id: 1,
        title: '篮球技能提升明显',
        content: '小明在本周的篮球训练中表现出色，投篮命中率有了显著提升...',
        createTime: '2024-01-14 16:30:00',
        childName: '小明',
        coachName: '张教练'
      },
      {
        id: 2,
        title: '游泳姿势纠正',
        content: '小红的自由泳姿势得到了很好的纠正，呼吸节奏也更加稳定...',
        createTime: '2024-01-13 11:45:00',
        childName: '小红',
        coachName: '李教练'
      }
    ]
    setTeachingDynamics(mockDynamics)
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([
        fetchAnnouncements(),
        fetchCourseEvents(),
        fetchTeachingDynamics()
      ])
      setLoading(false)
    }
    loadData()
  }, [])

  // 跳转到公告详情
  const handleAnnouncementClick = (announcement: Announcement) => {
    Taro.navigateTo({
      url: `/packageParent/announcement-detail/index?id=${announcement.id}`
    })
  }

  // 跳转到课程日历
  const handleCalendarClick = () => {
    Taro.navigateTo({
      url: '/packageParent/child-course-calendar/index'
    })
  }

  // 跳转到教学动态详情
  const handleDynamicClick = (dynamic: TeachingDynamic) => {
    Taro.navigateTo({
      url: `/packageParent/teaching-dynamics/index?id=${dynamic.id}`
    })
  }

  if (loading) {
    return (
      <View className="parent-home-page">
        <View className="loading-container">
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className="parent-home-page">
        {/* 主要内容区域 */}
        <Tabs
          value={activeTab}
          onChange={setActiveTab}
          className="content-tabs"
        >
          <TabPane title="首页" value="home">
            {/* 顶部欢迎区域 */}
            <View className="welcome-section">
              <View className="welcome-content">
                <Text className="welcome-title">家长端</Text>
                <Text className="welcome-subtitle">关注孩子的运动成长</Text>
              </View>
            </View>

            {/* 场馆公告 */}
            <View className="section">
              <View className="section-header">
                <Notice size="16" color={themeColor} />
                <Text className="section-title">场馆公告</Text>
                <View className="section-more">
                  <Text className="more-text">更多</Text>
                  <ArrowRight size="12" />
                </View>
              </View>
              <View className="announcement-list">
                {announcements.length > 0 ? (
                  announcements.slice(0, 3).map((announcement) => (
                    <Card
                      key={announcement.id}
                      className="announcement-card"
                      onClick={() => handleAnnouncementClick(announcement)}
                    >
                      <View className="announcement-content">
                        <Text className="announcement-title">{announcement.title}</Text>
                        <Text className="announcement-time">{announcement.createTime}</Text>
                      </View>
                    </Card>
                  ))
                ) : (
                  <View className="empty-state">
                    <Text className="empty-text">暂无公告</Text>
                  </View>
                )}
              </View>
            </View>

            {/* 子女课程日历 */}
            <View className="section">
              <View className="section-header">
                <CalendarIcon size="16" color={themeColor} />
                <Text className="section-title">子女课程日历</Text>
                <Button
                  className="view-calendar-btn"
                  size="small"
                  type="primary"
                  onClick={handleCalendarClick}
                >
                  查看日历
                </Button>
              </View>
              <View className="course-events">
                {courseEvents.length > 0 ? (
                  courseEvents.slice(0, 2).map((event) => (
                    <Card key={event.id} className="course-event-card">
                      <View className="event-content">
                        <View className="event-header">
                          <Text className="event-title">{event.title}</Text>
                          <Text className="event-type">{event.type}</Text>
                        </View>
                        <View className="event-info">
                          <Text className="event-child">学员：{event.childName}</Text>
                          <Text className="event-time">{event.date} {event.time}</Text>
                        </View>
                      </View>
                    </Card>
                  ))
                ) : (
                  <View className="empty-state">
                    <Text className="empty-text">暂无课程安排</Text>
                  </View>
                )}
              </View>
            </View>

            {/* 教学动态 */}
            <View className="section">
              <View className="section-header">
                <Trophy size="16" color={themeColor} />
                <Text className="section-title">教学动态</Text>
                <View className="section-more">
                  <Text className="more-text">更多</Text>
                  <ArrowRight size="12" />
                </View>
              </View>
              <View className="dynamics-list">
                {teachingDynamics.length > 0 ? (
                  teachingDynamics.slice(0, 2).map((dynamic) => (
                    <Card
                      key={dynamic.id}
                      className="dynamic-card"
                      onClick={() => handleDynamicClick(dynamic)}
                    >
                      <View className="dynamic-content">
                        <View className="dynamic-header">
                          <Text className="dynamic-title">{dynamic.title}</Text>
                          <Text className="dynamic-time">{dynamic.createTime}</Text>
                        </View>
                        <Text className="dynamic-text">{dynamic.content}</Text>
                        <View className="dynamic-footer">
                          <Text className="dynamic-child">学员：{dynamic.childName}</Text>
                          <Text className="dynamic-coach">教练：{dynamic.coachName}</Text>
                        </View>
                      </View>
                    </Card>
                  ))
                ) : (
                  <View className="empty-state">
                    <Text className="empty-text">暂无教学动态</Text>
                  </View>
                )}
              </View>
            </View>
          </TabPane>

          <TabPane title="课程管理" value="course">
            <View className="course-management-preview">
              <Text className="preview-title">课程管理</Text>
              <Text className="preview-description">管理子女的课程报名和课表安排</Text>
              <Button
                block
                type="primary"
                onClick={() => Taro.navigateTo({ url: '/packageParent/course-management/index' })}
              >
                进入课程管理
              </Button>
            </View>
          </TabPane>

          <TabPane title="我的" value="profile">
            <View className="profile-preview">
              <Text className="preview-title">个人中心</Text>
              <Text className="preview-description">管理个人信息、子女信息和订单</Text>
              <Button
                block
                type="primary"
                onClick={() => Taro.navigateTo({ url: '/packageParent/profile/index' })}
              >
                进入个人中心
              </Button>
            </View>
          </TabPane>
        </Tabs>

        {/* 底部导航 */}
        <Tabbar
          value={activeTab}
          onSwitch={setActiveTab}
          fixed
          safeAreaInsetBottom
          className="parent-tabbar"
        >
          <TabbarItem
            tabTitle="首页"
            icon={<Home />}
            value="home"
          />
          <TabbarItem
            tabTitle="课程管理"
            icon={<BookOpen />}
            value="course"
          />
          <TabbarItem
            tabTitle="我的"
            icon={<User />}
            value="profile"
          />
        </Tabbar>
      </View>
    </ConfigProvider>
  )
}

export default ParentHomePage