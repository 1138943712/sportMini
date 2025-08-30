import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { CalendarCard, Button, Tag, ConfigProvider,type CalendarCardValue  } from '@nutui/nutui-react-taro'
import { ArrowLeft, Clock, User } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import { getCourses } from '@/api/course'
import './index.scss'

interface Course {
  id: number
  courseName: string
  courseCategory: string
  startTime: string
  endTime: string
  sessionStartTime?: string
  sessionEndTime?: string
  price: number
  coachName?: string
  courseDate?: string
}

interface CalendarEvent {
  date: string
  courses: Course[]
}

const ChildCourseCalendarPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#667eea'

  const [selectedDate, setSelectedDate] = useState(new Date())
  const [courses, setCourses] = useState<Course[]>([])
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDateCourses, setSelectedDateCourses] = useState<Course[]>([])

  // 获取课程列表数据
  const fetchCourseList = async () => {
    try {
      setLoading(true)
      const res = await getCourses({
        pageNum: 1,
        pageSize: 50,
        keyword: ''
      })
      console.log('获取课程列表成功:', res)

      if (res && res.records) {
        // 根据startTime字段提取课程日期
        const coursesWithDates = res.records.map((course) => {
          let courseDate = ''
          if (course.startTime) {
            // 从startTime中提取日期部分 (例如: "2025-06-11 00:00:00" -> "2025-06-11")
            courseDate = course.startTime.split(' ')[0]
          }

          return {
            ...course,
            courseDate: courseDate
          }
        })

        console.log('处理后的课程数据:', coursesWithDates)
        setCourses(coursesWithDates)
        generateCalendarEvents(coursesWithDates)
      }
    } catch (error) {
      console.error('获取课程列表失败:', error)
    } finally {
      setLoading(false)
    }
  }

  // 生成日历事件数据
  const generateCalendarEvents = (courseList: Course[]) => {
    const eventsMap = new Map<string, Course[]>()

    courseList.forEach(course => {
      if (course.courseDate) {
        const dateKey = course.courseDate
        if (!eventsMap.has(dateKey)) {
          eventsMap.set(dateKey, [])
        }
        eventsMap.get(dateKey)!.push(course)
      }
    })

    const events: CalendarEvent[] = Array.from(eventsMap.entries()).map(([date, courses]) => ({
      date,
      courses
    }))

    console.log('生成的日历事件:', events)
    setCalendarEvents(events)
  }

  // 处理日期选择
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    const dateStr = date.toISOString().split('T')[0] // 格式化为 YYYY-MM-DD
    const dayEvents = calendarEvents.find(event => event.date === dateStr)
    setSelectedDateCourses(dayEvents?.courses || [])
  }

  // 跳转到课程详情
  const handleCourseClick = (course: Course) => {
    Taro.navigateTo({
      url: `/packageCourse/course-detail/course-detail?id=${course.id}`
    })
  }

  // 返回上一页
  const handleBack = () => {
    Taro.navigateBack()
  }

  // 格式化时间
  const formatTime = (timeStr: string) => {
    if (!timeStr) return ''
    // 如果是完整的日期时间格式，提取时间部分
    if (timeStr.includes(' ')) {
      const timePart = timeStr.split(' ')[1]
      return timePart ? timePart.substring(0, 5) : ''
    }
    // 如果已经是时间格式，直接返回前5位
    return timeStr.substring(0, 5)
  }

  // 获取课程状态颜色
  const getCourseStatusColor = (category: string) => {
    const colors = {
      '篮球': '#FF6B6B',
      '游泳': '#4ECDC4',
      '足球': '#45B7D1',
      '网球': '#96CEB4',
      '羽毛球': '#FFEAA7',
      '乒乓球': '#DDA0DD'
    }
    return colors[category] || themeColor
  }

  // 自定义日历渲染函数
  const renderCalendarDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0] // 格式化为 YYYY-MM-DD
    const dayEvents = calendarEvents.find(event => event.date === dateStr)

    if (dayEvents && dayEvents.courses.length > 0) {
      return (
        <View className="calendar-day-with-events">
          <Text className="day-number">{date.getDate()}</Text>
          <View className="event-dots">
            {dayEvents.courses.slice(0, 3).map((course, index) => (
              <View
                key={index}
                className="event-dot"
                style={{ backgroundColor: getCourseStatusColor(course.courseCategory) }}
              />
            ))}
            {dayEvents.courses.length > 3 && (
              <Text className="more-events">+{dayEvents.courses.length - 3}</Text>
            )}
          </View>
        </View>
      )
    }

    return null
  }

  useEffect(() => {
    fetchCourseList()
  }, [])

  useEffect(() => {
    if (calendarEvents.length > 0) {
      const today = new Date().toISOString().split('T')[0] // 格式化为 YYYY-MM-DD
      const todayEvents = calendarEvents.find(event => event.date === today)
      setSelectedDateCourses(todayEvents?.courses || [])
    }
  }, [calendarEvents])

  if (loading) {
    return (
      <View className="course-calendar-page">
        <View className="loading-container">
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className="course-calendar-page">


        {/* 日历组件 */}
        <View className="calendar-container">
          <CalendarCard
            value={selectedDate}
            onChange={handleDateSelect}
          />
        </View>

        {/* 选中日期的课程列表 */}
        <View className="selected-date-section">
          <View className="section-header">
            <Text className="section-title">
              {selectedDate.toLocaleDateString('zh-CN', {
                month: 'long',
                day: 'numeric'
              })} 的课程安排
            </Text>
            <Text className="course-count">共 {selectedDateCourses.length} 节课</Text>
          </View>

          <View className="course-list">
            {selectedDateCourses.length > 0 ? (
              selectedDateCourses.map((course) => (
                <View
                  key={course.id}
                  className="course-card"
                  onClick={() => handleCourseClick(course)}
                >
                  <View className="course-header">
                    <Text className="course-name">{course.courseName}</Text>
                    <Tag
                      color={getCourseStatusColor(course.courseCategory)}
                      textColor="#fff"
                      size="small"
                    >
                      {course.courseCategory}
                    </Tag>
                  </View>

                  <View className="course-info">
                    <View className="info-item">
                      <Clock size="14" color="#999" />
                      <Text className="info-text">
                        {course.sessionStartTime && course.sessionEndTime
                          ? `${formatTime(course.sessionStartTime)} - ${formatTime(course.sessionEndTime)}`
                          : course.startTime && course.endTime
                          ? `${formatTime(course.startTime)} - ${formatTime(course.endTime)}`
                          : '时间待定'
                        }
                      </Text>
                    </View>

                    {course.coachName && (
                      <View className="info-item">
                        <User size="14" color="#999" />
                        <Text className="info-text">教练：{course.coachName}</Text>
                      </View>
                    )}
                  </View>

                  <View className="course-footer">
                    <Text className="course-price">¥{course.price}</Text>
                    <Button size="small" type="primary" onClick={() => handleCourseClick(course)}>
                      查看详情
                    </Button>
                  </View>
                </View>
              ))
            ) : (
              <View className="empty-state">
                <Text className="empty-text">当天暂无课程安排</Text>
                <Text className="empty-desc">选择其他日期查看课程</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </ConfigProvider>
  )
}

export default ChildCourseCalendarPage
