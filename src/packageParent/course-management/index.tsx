import React, { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import { Tabs, TabPane, Card, Button, Avatar, Badge, ConfigProvider } from '@nutui/nutui-react-taro'
import { User, Calendar, Trophy, ArrowRight, Location } from '@nutui/icons-react-taro'
import { useAppStore } from '@/store/app'
import './index.scss'

interface Child {
  id: number
  name: string
  age: number
  avatar: string
  grade: string
  enrolledCourses: number
}

interface CourseCategory {
  id: number
  name: string
  icon: string
  courseCount: number
  description: string
}

interface Course {
  id: number
  name: string
  category: string
  coach: string
  time: string
  duration: string
  price: number
  capacity: number
  enrolled: number
  level: string
  description: string
  image: string
}

interface Schedule {
  id: number
  courseName: string
  date: string
  time: string
  coach: string
  location: string
  status: 'upcoming' | 'completed' | 'cancelled'
}

const CourseManagementPage = () => {
  const { endpoint } = useAppStore()
  const themeColor = endpoint?.color || '#667eea'
  
  const [activeTab, setActiveTab] = useState('children')
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)
  const [children, setChildren] = useState<Child[]>([])
  const [categories, setCategories] = useState<CourseCategory[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [loading, setLoading] = useState(true)

  // 模拟获取子女列表
  const fetchChildren = async () => {
    const mockChildren: Child[] = [
      {
        id: 1,
        name: '小明',
        age: 8,
        avatar: '',
        grade: '二年级',
        enrolledCourses: 3
      },
      {
        id: 2,
        name: '小红',
        age: 10,
        avatar: '',
        grade: '四年级',
        enrolledCourses: 2
      }
    ]
    setChildren(mockChildren)
    if (mockChildren.length > 0) {
      setSelectedChild(mockChildren[0])
    }
  }

  // 模拟获取课程分类
  const fetchCategories = async () => {
    const mockCategories: CourseCategory[] = [
      {
        id: 1,
        name: '篮球',
        icon: '🏀',
        courseCount: 12,
        description: '提升篮球技能，培养团队合作精神'
      },
      {
        id: 2,
        name: '游泳',
        icon: '🏊',
        courseCount: 8,
        description: '学习游泳技能，增强体质'
      },
      {
        id: 3,
        name: '足球',
        icon: '⚽',
        courseCount: 10,
        description: '足球基础训练，提升运动能力'
      },
      {
        id: 4,
        name: '羽毛球',
        icon: '🏸',
        courseCount: 6,
        description: '羽毛球技能训练，锻炼反应能力'
      }
    ]
    setCategories(mockCategories)
  }

  // 模拟获取课程列表
  const fetchCourses = async () => {
    const mockCourses: Course[] = [
      {
        id: 1,
        name: '篮球基础班',
        category: '篮球',
        coach: '张教练',
        time: '周六 14:00-16:00',
        duration: '2小时',
        price: 200,
        capacity: 20,
        enrolled: 15,
        level: '初级',
        description: '适合初学者的篮球基础训练课程',
        image: ''
      },
      {
        id: 2,
        name: '游泳提高班',
        category: '游泳',
        coach: '李教练',
        time: '周日 10:00-11:30',
        duration: '1.5小时',
        price: 250,
        capacity: 15,
        enrolled: 12,
        level: '中级',
        description: '提升游泳技能，学习多种泳姿',
        image: ''
      }
    ]
    setCourses(mockCourses)
  }

  // 模拟获取子女课表
  const fetchSchedules = async () => {
    const mockSchedules: Schedule[] = [
      {
        id: 1,
        courseName: '篮球基础班',
        date: '2024-01-20',
        time: '14:00-16:00',
        coach: '张教练',
        location: '篮球馆A',
        status: 'upcoming'
      },
      {
        id: 2,
        courseName: '游泳提高班',
        date: '2024-01-21',
        time: '10:00-11:30',
        coach: '李教练',
        location: '游泳馆',
        status: 'upcoming'
      },
      {
        id: 3,
        courseName: '篮球基础班',
        date: '2024-01-13',
        time: '14:00-16:00',
        coach: '张教练',
        location: '篮球馆A',
        status: 'completed'
      }
    ]
    setSchedules(mockSchedules)
  }

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([
        fetchChildren(),
        fetchCategories(),
        fetchCourses(),
        fetchSchedules()
      ])
      setLoading(false)
    }
    loadData()
  }, [])

  // 选择子女
  const handleChildSelect = (child: Child) => {
    setSelectedChild(child)
  }

  // 跳转到课程分类详情
  const handleCategoryClick = (category: CourseCategory) => {
    Taro.navigateTo({
      url: `/packageParent/course-category/index?categoryId=${category.id}&categoryName=${category.name}`
    })
  }

  // 跳转到课程详情
  const handleCourseClick = (course: Course) => {
    Taro.navigateTo({
      url: `/packageParent/course-detail/index?courseId=${course.id}`
    })
  }

  // 课程报名
  const handleCourseRegister = (course: Course) => {
    if (!selectedChild) {
      Taro.showToast({
        title: '请先选择子女',
        icon: 'none'
      })
      return
    }
    
    Taro.navigateTo({
      url: `/packageParent/course-registration/index?courseId=${course.id}&childId=${selectedChild.id}`
    })
  }

  // 查看完整课表
  const handleViewFullSchedule = () => {
    if (!selectedChild) {
      Taro.showToast({
        title: '请先选择子女',
        icon: 'none'
      })
      return
    }
    
    Taro.navigateTo({
      url: `/packageParent/child-schedule/index?childId=${selectedChild.id}`
    })
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return '即将开始'
      case 'completed': return '已完成'
      case 'cancelled': return '已取消'
      default: return '未知'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return '#52c41a'
      case 'completed': return '#1890ff'
      case 'cancelled': return '#ff4d4f'
      default: return '#d9d9d9'
    }
  }

  if (loading) {
    return (
      <View className="course-management-page">
        <View className="loading-container">
          <Text className="loading-text">加载中...</Text>
        </View>
      </View>
    )
  }

  return (
    <ConfigProvider theme={{ nutuiColorPrimary: themeColor }}>
      <View className="course-management-page">
        <Tabs
          value={activeTab}
          onChange={setActiveTab}
          type="smile"
          className="course-tabs"
        >
          <TabPane title="子女选择" value="children">
            <View className="children-section">
              <View className="section-title">
                <User size="16" color={themeColor} />
                <Text className="title-text">选择子女</Text>
              </View>
              <View className="children-list">
                {children.map((child) => (
                  <Card
                    key={child.id}
                    className={`child-card ${selectedChild?.id === child.id ? 'selected' : ''}`}
                    onClick={() => handleChildSelect(child)}
                  >
                    <View className="child-content">
                      <Avatar
                        size="large"
                        src={child.avatar}
                        className="child-avatar"
                      >
                        {child.name.charAt(0)}
                      </Avatar>
                      <View className="child-info">
                        <Text className="child-name">{child.name}</Text>
                        <Text className="child-grade">{child.grade} · {child.age}岁</Text>
                        <Badge value={child.enrolledCourses} className="course-badge">
                          <Text className="enrolled-text">已报名课程</Text>
                        </Badge>
                      </View>
                      {selectedChild?.id === child.id && (
                        <View className="selected-indicator">
                          <Text className="selected-text">已选择</Text>
                        </View>
                      )}
                    </View>
                  </Card>
                ))}
              </View>
            </View>
          </TabPane>

          <TabPane title="课程分类" value="categories">
            <View className="categories-section">
              <View className="section-title">
                <Trophy size="16" color={themeColor} />
                <Text className="title-text">课程分类</Text>
              </View>
              <View className="categories-grid">
                {categories.map((category) => (
                  <Card
                    key={category.id}
                    className="category-card"
                    onClick={() => handleCategoryClick(category)}
                  >
                    <View className="category-content">
                      <Text className="category-icon">{category.icon}</Text>
                      <Text className="category-name">{category.name}</Text>
                      <Text className="category-count">{category.courseCount}门课程</Text>
                      <Text className="category-desc">{category.description}</Text>
                      <View className="category-arrow">
                        <ArrowRight size="16" color="#999" />
                      </View>
                    </View>
                  </Card>
                ))}
              </View>
            </View>
          </TabPane>

          <TabPane title="推荐课程" value="courses">
            <View className="courses-section">
              <View className="section-title">
                <Calendar size="16" color={themeColor} />
                <Text className="title-text">推荐课程</Text>
              </View>
              <View className="courses-list">
                {courses.map((course) => (
                  <Card key={course.id} className="course-card">
                    <View className="course-content">
                      <View className="course-header">
                        <Text className="course-name">{course.name}</Text>
                        <Text className="course-level">{course.level}</Text>
                      </View>
                      <View className="course-info">
                        <Text className="course-coach">教练：{course.coach}</Text>
                        <Text className="course-time">{course.time}</Text>
                        <Text className="course-price">¥{course.price}/{course.duration}</Text>
                      </View>
                      <View className="course-stats">
                        <Text className="course-capacity">
                          已报名 {course.enrolled}/{course.capacity} 人
                        </Text>
                        <View className="course-progress">
                          <View 
                            className="progress-bar"
                            style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                          />
                        </View>
                      </View>
                      <View className="course-actions">
                        <Button
                          size="small"
                          type="default"
                          onClick={() => handleCourseClick(course)}
                        >
                          查看详情
                        </Button>
                        <Button
                          size="small"
                          type="primary"
                          onClick={() => handleCourseRegister(course)}
                          disabled={course.enrolled >= course.capacity}
                        >
                          {course.enrolled >= course.capacity ? '已满员' : '立即报名'}
                        </Button>
                      </View>
                    </View>
                  </Card>
                ))}
              </View>
            </View>
          </TabPane>

          <TabPane title="子女课表" value="schedule">
            <View className="schedule-section">
              <View className="section-header">
                <View className="section-title">
                  <Calendar size="16" color={themeColor} />
                  <Text className="title-text">
                    {selectedChild ? `${selectedChild.name}的课表` : '请先选择子女'}
                  </Text>
                </View>
                <Button
                  size="small"
                  type="primary"
                  onClick={handleViewFullSchedule}
                  disabled={!selectedChild}
                >
                  完整课表
                </Button>
              </View>
              
              {selectedChild ? (
                <View className="schedule-list">
                  {schedules.map((schedule) => (
                    <Card key={schedule.id} className="schedule-card">
                      <View className="schedule-content">
                        <View className="schedule-header">
                          <Text className="schedule-course">{schedule.courseName}</Text>
                          <Badge
                            value={getStatusText(schedule.status)}
                            color={getStatusColor(schedule.status)}
                          />
                        </View>
                        <View className="schedule-info">
                          <View className="schedule-time">
                            <Text className="schedule-date">{schedule.date}</Text>
                            <Text className="schedule-period">{schedule.time}</Text>
                          </View>
                          <View className="schedule-details">
                            <View className="schedule-coach">
                              <User size="12" color="#666" />
                              <Text className="coach-text">{schedule.coach}</Text>
                            </View>
                            <View className="schedule-location">
                              <Location size="12" color="#666" />
                              <Text className="location-text">{schedule.location}</Text>
                            </View>
                          </View>
                        </View>
                      </View>
                    </Card>
                  ))}
                </View>
              ) : (
                <View className="empty-state">
                  <Text className="empty-text">请先在"子女选择"中选择一个子女</Text>
                </View>
              )}
            </View>
          </TabPane>
        </Tabs>
      </View>
    </ConfigProvider>
  )
}

export default CourseManagementPage