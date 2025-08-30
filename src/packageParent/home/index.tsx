import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import { Tabs, TabPane, NoticeBar, Button, Calendar, ConfigProvider, Tabbar, TabbarItem } from '@nutui/nutui-react-taro'
import { Home, Message, User, Notice, ArrowRight,Star } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getAnnouncements } from '@/api/announcements'
import { getCourses } from '@/api/course'
import './index.scss'
import CourseManagementPage from "@/packageParent/components/CourseManagement";
import MyModule from "@/packageParent/components/MyModule";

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

interface Course {
  id: number
  courseName: string
  courseCategory: string
  startTime: string
  endTime: string
  price: number
  coachName?: string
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
  const [activeTab, setActiveTab] = useState('0')

  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [courseEvents, setCourseEvents] = useState<CourseEvent[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [teachingDynamics, setTeachingDynamics] = useState<TeachingDynamic[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())

  // 获取场馆公告
  const fetchAnnouncements = async () => {
    try {
      const res = await getAnnouncements({
        pageNum: 1,
        pageSize: 5
      })
      console.log('获取公告成功:', res);

      if (res && res.records) {
        setAnnouncements(res.records)
      }
    } catch (error) {
      console.error('获取公告失败:', error)
    }
  }

  // 获取课程列表数据
  const fetchCourseList = async () => {
    try {
      const res = await getCourses({
        pageNum: 1,
        pageSize: 2, // 只获取前两个
        keyword: ''
      })
      console.log('获取课程列表成功:', res);

      if (res && res.records) {
        setCourses(res.records)
      }
    } catch (error) {
      console.error('获取课程列表失败:', error)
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

    ]
    setTeachingDynamics(mockDynamics)
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([
        fetchAnnouncements(),
        fetchCourseList(),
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
        {
          activeTab === '0' && (

            <>
              <View className="section">
                <View className="section-header">
                  <Notice size="16" color={themeColor} />
                  <Text className="section-title">场馆公告</Text>
                  <View className="section-more" onClick={() => Taro.navigateTo({
                    url: '/packageBusiness/announcement-list/index'
                  })}>
                    <Text className="more-text">更多</Text>
                    <ArrowRight size="12" />
                  </View>
                </View>
                <View className="announcement-list">
                  {announcements.length > 0 ? (
                    announcements.slice(0, 3).map((announcement) => (
                      <View
                        key={announcement.id}
                        className="announcement-card"
                        onClick={() => handleAnnouncementClick(announcement)}
                      >
                        <View className="announcement-content">
                          <Text className="announcement-title">{announcement.title}</Text>
                          <Text className="announcement-time">{announcement.createTime}</Text>
                        </View>
                      </View>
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
                  {/* <CalendarIcon size="16" color={themeColor} /> */}
                  <Text className="section-title">课程日历</Text>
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
                  {courses.length > 0 ? (
                    courses.map((course) => (
                      <View key={course.id} className="course-event-card">
                        <View className="event-content">
                          <View className="event-header">
                            <Text className="event-title">{course.courseName}</Text>
                            <Text className="event-type">{course.courseCategory}</Text>
                          </View>
                          <View className="event-info">
                            <Text className="event-child">价格：¥{course.price}</Text>
                            <Text className="event-time">{course.startTime && course.endTime ? `${course.startTime} - ${course.endTime}` : '时间待定'}</Text>
                          </View>
                          {course.coachName && (
                            <View className="event-coach">
                              <Text className="coach-text">教练：{course.coachName}</Text>
                            </View>
                          )}
                        </View>
                      </View>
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
                  {/* <Trophy size="16" color={themeColor} /> */}
                  <Text className="section-title">教学动态</Text>
                  {/*<View className="section-more">*/}
                  {/*  <Text className="more-text">更多</Text>*/}
                  {/*  <ArrowRight size="12" />*/}
                  {/*</View>*/}
                </View>
                <View className="dynamics-list">
                  {teachingDynamics.length > 0 ? (
                    teachingDynamics.slice(0, 2).map((dynamic) => (
                      <View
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
                      </View>
                    ))
                  ) : (
                    <View className="empty-state">
                      <Text className="empty-text">暂无教学动态</Text>
                    </View>
                  )}
                </View>
              </View>
            </>

          )
        }
        {
          activeTab === '1' && (
            <>
              <CourseManagementPage/>
            </>
          )
        }
        {
          activeTab === '2' && (
           <>
               <MyModule/>
            </>
          )
        }

        <Tabbar
          fixed
          value={Number(activeTab)}
          onSwitch={(value) => setActiveTab(String(value))}
        >
          <Tabbar.Item title="首页" icon={<Home />} >

          </Tabbar.Item>
          <Tabbar.Item title="课程" icon={<Star />} />
          <Tabbar.Item title="我的" icon={<User />} />
        </Tabbar>
      </View>
    </ConfigProvider>
  )
}

export default ParentHomePage
